/* global process */
import type { IncomingMessage, ServerResponse } from 'node:http';

const VERCEL_API_BASE = 'https://api.vercel.com';
const UPSTREAM_TIMEOUT_MS = 15_000;
const UPSTREAM_LIMIT = 100; // aggregate endpoint max, so every time bucket is returned
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
// Vercel Web Analytics only retains ~30 days. The API rejects count queries
// whose window starts more than ~32 days ago (400), so comparison windows
// older than that are skipped instead of failing the whole response.
const RETENTION_MS = 32 * DAY_MS;

export type PeriodKey = '24h' | '7d' | '30d';

export interface AnalyticsEnv {
  VERCEL_TOKEN?: string;
  VERCEL_PROJECT_ID?: string;
  VERCEL_TEAM_ID?: string;
}

export interface AnalyticsTotals {
  pageviews: number;
  visitors: number;
}

export interface AnalyticsSeriesPoint {
  timestamp: number; // epoch ms, bucket start
  pageviews: number;
  visitors: number;
}

export type AnalyticsError = 'not_configured' | 'invalid_period' | 'upstream';

export interface AnalyticsResult {
  ok: boolean;
  error?: AnalyticsError;
  message?: string;
  period: PeriodKey;
  from: number;
  to: number;
  totals: AnalyticsTotals;
  previous: AnalyticsTotals | null;
  series: AnalyticsSeriesPoint[];
}

const PERIOD_MS: Record<PeriodKey, number> = {
  '24h': 24 * HOUR_MS,
  '7d': 7 * DAY_MS,
  '30d': 30 * DAY_MS,
};

const GRANULARITY: Record<PeriodKey, 'hour' | 'day'> = {
  '24h': 'hour',
  '7d': 'day',
  '30d': 'day',
};

const BUCKET_MS: Record<PeriodKey, number> = {
  '24h': HOUR_MS,
  '7d': DAY_MS,
  '30d': DAY_MS,
};

const ZERO_TOTALS: AnalyticsTotals = { pageviews: 0, visitors: 0 };

function normalizePeriod(value: string | undefined): PeriodKey | null {
  if (value === '24h' || value === '7d' || value === '30d') return value;
  const lower = value?.toLowerCase();
  if (lower === '24h' || lower === '24') return '24h';
  if (lower === '7d' || lower === '7' || lower === '1w' || lower === 'week') return '7d';
  if (lower === '30d' || lower === '30' || lower === 'month') return '30d';
  return null;
}

function toFiniteNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function parseTimestamp(value: unknown): number {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

class UpstreamError extends Error {}

function buildParams(env: AnalyticsEnv, extra: Record<string, string>): URLSearchParams {
  const params = new URLSearchParams();
  if (env.VERCEL_PROJECT_ID) params.set('projectId', env.VERCEL_PROJECT_ID);
  if (env.VERCEL_TEAM_ID) params.set('teamId', env.VERCEL_TEAM_ID);
  for (const [key, value] of Object.entries(extra)) params.set(key, value);
  return params;
}

async function fetchVercel(
  path: string,
  params: URLSearchParams,
  env: AnalyticsEnv,
): Promise<unknown> {
  if (!env.VERCEL_TOKEN) throw new UpstreamError('VERCEL_TOKEN is not set');
  const url = new URL(path, VERCEL_API_BASE);
  url.search = params.toString();

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Authorization: `Bearer ${env.VERCEL_TOKEN}` },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    throw new UpstreamError(
      error instanceof Error ? error.message : 'Network error calling Vercel API',
    );
  }

  if (!response.ok) {
    throw new UpstreamError(`Vercel API responded with ${response.status}`);
  }
  return await response.json();
}

async function fetchCount(
  since: number,
  until: number,
  env: AnalyticsEnv,
): Promise<AnalyticsTotals> {
  const json = await fetchVercel(
    '/v1/query/web-analytics/visits/count',
    buildParams(env, { since: String(since), until: String(until) }),
    env,
  );
  const data = (json as { data?: Record<string, unknown> }).data;
  return {
    pageviews: toFiniteNumber(data?.pageviews),
    visitors: toFiniteNumber(data?.visitors),
  };
}

async function fetchSeries(
  since: number,
  until: number,
  period: PeriodKey,
  env: AnalyticsEnv,
): Promise<AnalyticsSeriesPoint[]> {
  const json = await fetchVercel(
    '/v1/query/web-analytics/visits/aggregate',
    buildParams(env, {
      since: String(since),
      until: String(until),
      by: GRANULARITY[period],
      limit: String(UPSTREAM_LIMIT),
    }),
    env,
  );
  const rows = (json as { data?: unknown[] }).data ?? [];

  const bucketMs = BUCKET_MS[period];
  const bucketStart = Math.floor(since / bucketMs) * bucketMs;
  const bucketCount = Math.floor((until - bucketStart) / bucketMs) + 1;

  const buckets = new Map<number, AnalyticsSeriesPoint>();
  for (const row of rows) {
    const record = row as Record<string, unknown>;
    const timestamp = parseTimestamp(record.timestamp);
    if (!timestamp) continue;
    const key = Math.floor(timestamp / bucketMs) * bucketMs;
    buckets.set(key, {
      timestamp: key,
      pageviews: toFiniteNumber(record.pageviews),
      visitors: toFiniteNumber(record.visitors),
    });
  }

  const series: AnalyticsSeriesPoint[] = [];
  for (let i = 0; i < bucketCount; i++) {
    const key = bucketStart + i * bucketMs;
    series.push(buckets.get(key) ?? { timestamp: key, pageviews: 0, visitors: 0 });
  }
  return series;
}

export async function getAnalytics(
  periodRaw: string | undefined,
  env: AnalyticsEnv,
): Promise<AnalyticsResult> {
  const period = normalizePeriod(periodRaw);
  const now = Date.now();

  if (!period) {
    return {
      ok: false,
      error: 'invalid_period',
      message: `Unsupported period "${periodRaw ?? ''}". Use 24h, 7d or 30d.`,
      period: '7d',
      from: now,
      to: now,
      totals: ZERO_TOTALS,
      previous: null,
      series: [],
    };
  }

  if (!env.VERCEL_TOKEN || !env.VERCEL_PROJECT_ID) {
    return {
      ok: false,
      error: 'not_configured',
      message:
        'VERCEL_TOKEN and VERCEL_PROJECT_ID must be set (plus VERCEL_TEAM_ID for team projects).',
      period,
      from: now,
      to: now,
      totals: ZERO_TOTALS,
      previous: null,
      series: [],
    };
  }

  const range = PERIOD_MS[period];
  const bucketMs = BUCKET_MS[period];
  const bucketCount = range / bucketMs; // 24 (hourly), 7 or 30 (daily)

  // Align the window to the bucket grid so the series is exactly
  // bucketCount points (the last bucket is the current, possibly partial one).
  const to = Math.floor(now / bucketMs) * bucketMs;
  const from = to - (bucketCount - 1) * bucketMs;
  const prevTo = from;
  const prevFrom = from - bucketCount * bucketMs;

  // The previous window must sit inside Vercel's retention window, otherwise
  // the count API rejects it with a 400. Never let that take the whole
  // response down — degrade to `previous: null` instead.
  let previous: AnalyticsTotals | null = null;
  if (Date.now() - prevFrom < RETENTION_MS) {
    try {
      previous = await fetchCount(prevFrom, prevTo, env);
    } catch {
      previous = null;
    }
  }

  try {
    const [totals, series] = await Promise.all([
      fetchCount(from, to, env),
      fetchSeries(from, to, period, env),
    ]);

    return {
      ok: true,
      period,
      from,
      to,
      totals,
      previous,
      series,
    };
  } catch (error) {
    return {
      ok: false,
      error: 'upstream',
      message: error instanceof Error ? error.message : 'Upstream Vercel API failure',
      period,
      from,
      to,
      totals: ZERO_TOTALS,
      previous: null,
      series: [],
    };
  }
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const period = url.searchParams.get('period') ?? '7d';
    const result = await getAnalytics(period, process.env as AnalyticsEnv);

    res.statusCode = result.ok ? 200 : 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=60');
    res.end(JSON.stringify(result));
  } catch {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ ok: false, error: 'server', message: 'Unexpected server error' }));
  }
}
