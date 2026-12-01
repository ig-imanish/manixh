import { useEffect, useState } from 'react';
import { HiCog, HiRefresh } from 'react-icons/hi';
import {
  analyticsPeriods,
  defaultAnalyticsPeriod,
  type AnalyticsPeriod,
} from '../../data/analytics';
import { useAnalytics } from '../../hooks/useAnalytics';
import AnalyticsChart from './AnalyticsChart';
import './AnalyticsDashboard.css';

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

function percentChange(
  current: number,
  previous: number | undefined,
): number | null {
  if (previous === undefined || previous <= 0) return null;
  return ((current - previous) / previous) * 100;
}

function StatCard({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: number | null;
}) {
  return (
    <div className="analytics-stat-card">
      <span className="analytics-stat-label">{label}</span>
      <span className="analytics-stat-value">{value}</span>
      {change !== null && (
        <span
          className={`analytics-stat-change ${
            change >= 0
              ? 'analytics-stat-change-up'
              : 'analytics-stat-change-down'
          }`}
        >
          {change >= 0 ? '↑' : '↓'} {Math.abs(change).toFixed(1)}%
        </span>
      )}
    </div>
  );
}

function AnalyticsNotice({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="analytics-notice">
      <span className="analytics-notice-title">{title}</span>
      <p className="analytics-notice-message">{message}</p>
      <button
        type="button"
        className="analytics-notice-retry"
        onClick={onRetry}
      >
        <HiRefresh className="arrow-icon" />
        <span>Try again</span>
      </button>
    </div>
  );
}

const SKELETON_BAR_HEIGHTS = [
  42, 58, 46, 72, 60, 82, 50, 66, 76, 56, 46, 72, 88, 62, 52, 46, 72, 82, 56,
  66, 60, 46, 70, 92,
];

function AnalyticsSkeleton() {
  return (
    <div className="analytics-loading" aria-label="Loading analytics">
      <div className="analytics-stats">
        <div className="analytics-stat-card">
          <div className="analytics-skeleton-line" />
        </div>
        <div className="analytics-stat-card">
          <div className="analytics-skeleton-line" />
        </div>
      </div>

      <div className="analytics-chart-card analytics-chart-card-loading">
        <div className="analytics-chart-topbar">
          <div className="analytics-chart-topbar-left">
            <div className="analytics-skeleton-block analytics-skeleton-gear" />
            <div className="analytics-skeleton-block analytics-skeleton-codelabel" />
          </div>
          <div className="analytics-period-tabs" aria-hidden="true">
            <div className="analytics-skeleton-block analytics-skeleton-tab" />
            <div className="analytics-skeleton-block analytics-skeleton-tab" />
            <div className="analytics-skeleton-block analytics-skeleton-tab" />
          </div>
        </div>

        <div className="analytics-skeleton-legend">
          <div className="analytics-skeleton-block analytics-skeleton-legend-dot" />
          <div className="analytics-skeleton-block analytics-skeleton-legend-text" />
          <div className="analytics-skeleton-block analytics-skeleton-legend-dot" />
          <div className="analytics-skeleton-block analytics-skeleton-legend-text" />
        </div>

        <div className="analytics-skeleton-bars">
          {SKELETON_BAR_HEIGHTS.map((height, index) => (
            <div
              key={index}
              className="analytics-skeleton-bar"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AnalyticsDashboard({
  onRefetch,
}: {
  onRefetch?: (refetch: () => void) => void;
}) {
  const [period, setPeriod] = useState<AnalyticsPeriod>(defaultAnalyticsPeriod);
  const { status, data, errorMessage, refetch } = useAnalytics(period);

  useEffect(() => {
    onRefetch?.(refetch);
  }, [onRefetch, refetch]);

  return (
    <>
      {status === 'loading' ? (
        <AnalyticsSkeleton />
      ) : status === 'not_configured' ? (
        <AnalyticsNotice
          title="Analytics not configured"
          message="Add VERCEL_TOKEN, VERCEL_PROJECT_ID and VERCEL_TEAM_ID (if the project is on a team) as environment variables on Vercel, then redeploy."
          onRetry={refetch}
        />
      ) : status === 'error' ? (
        <AnalyticsNotice
          title="Couldn't load analytics"
          message={errorMessage ?? 'Something went wrong.'}
          onRetry={refetch}
        />
      ) : status === 'empty' ? (
        <AnalyticsNotice
          title="No data yet"
          message="Vercel Web Analytics hasn't recorded any visitors for this period yet."
          onRetry={refetch}
        />
      ) : (
        <>
          <div className="analytics-stats">
            <StatCard
              label="Visitors"
              value={formatNumber(data?.totals.visitors ?? 0)}
              change={percentChange(
                data?.totals.visitors ?? 0,
                data?.previous?.visitors,
              )}
            />
            <StatCard
              label="Page Views"
              value={formatNumber(data?.totals.pageviews ?? 0)}
              change={percentChange(
                data?.totals.pageviews ?? 0,
                data?.previous?.pageviews,
              )}
            />
          </div>

          <div className="analytics-chart-card">
            <div className="analytics-chart-topbar">
              <div className="analytics-chart-topbar-left">
                <HiCog className="analytics-chart-gear" aria-hidden="true" />
                <span className="analytics-chart-codelabel">
                  ~/analytics.tsx
                </span>
              </div>
              <div
                className="analytics-period-tabs"
                role="tablist"
                aria-label="Analytics period"
              >
                {analyticsPeriods.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    role="tab"
                    aria-selected={period === option.key}
                    className={`analytics-period-tab${
                      period === option.key
                        ? ' analytics-period-tab-active'
                        : ''
                    }`}
                    onClick={() => setPeriod(option.key)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="analytics-chart-legend">
              <span className="analytics-legend-item">
                <i className="analytics-legend-dot analytics-legend-visitors" />
                Visitors
              </span>
              <span className="analytics-legend-item">
                <i className="analytics-legend-dot analytics-legend-pageviews" />
                Page Views
              </span>
            </div>

            {data && data.series.length > 0 ? (
              <AnalyticsChart period={period} series={data.series} />
            ) : (
              <div className="analytics-empty-chart">
                No time-series data for this period.
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
