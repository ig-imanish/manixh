export type AnalyticsPeriod = '24h' | '7d' | '30d';

export interface AnalyticsPeriodOption {
  key: AnalyticsPeriod;
  label: string;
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

export interface AnalyticsResponse {
  ok: boolean;
  error?: AnalyticsError;
  message?: string;
  period: AnalyticsPeriod;
  from: number;
  to: number;
  totals: AnalyticsTotals;
  previous: AnalyticsTotals | null;
  series: AnalyticsSeriesPoint[];
}

export const analyticsPeriods: AnalyticsPeriodOption[] = [
  { key: '24h', label: '24H' },
  { key: '7d', label: '7D' },
  { key: '30d', label: '30D' },
];

export const defaultAnalyticsPeriod: AnalyticsPeriod = '7d';
