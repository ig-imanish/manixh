import { useCallback, useEffect, useState } from 'react';
import type { AnalyticsPeriod, AnalyticsResponse } from '../data/analytics';

export type AnalyticsStatus =
  'loading' | 'success' | 'empty' | 'error' | 'not_configured';

export interface UseAnalyticsResult {
  status: AnalyticsStatus;
  data: AnalyticsResponse | null;
  errorMessage: string | null;
  refetch: () => void;
}

export const useAnalytics = (period: AnalyticsPeriod): UseAnalyticsResult => {
  const [status, setStatus] = useState<AnalyticsStatus>('loading');
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setErrorMessage(null);

    const load = async () => {
      try {
        const response = await fetch(`/api/analytics?period=${period}`, {
          signal: controller.signal,
        });

        let payload: Partial<AnalyticsResponse> | null = null;
        try {
          payload = (await response.json()) as Partial<AnalyticsResponse>;
        } catch {
          payload = null;
        }

        if (!payload || payload.ok === false) {
          const error = payload?.error;
          setStatus(error === 'not_configured' ? 'not_configured' : 'error');
          setErrorMessage(
            payload?.message ??
              'Something went wrong while fetching analytics data.',
          );
          return;
        }

        if (!payload.totals) {
          setStatus('error');
          setErrorMessage(
            'The analytics service returned an unexpected response.',
          );
          return;
        }

        if (payload.totals.pageviews === 0 && payload.totals.visitors === 0) {
          setData(null);
          setStatus('empty');
          return;
        }

        setData(payload as AnalyticsResponse);
        setStatus('success');
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
        setStatus('error');
        setErrorMessage(
          'Could not reach the analytics service. Please try again.',
        );
      }
    };

    load();
    return () => controller.abort();
  }, [period, requestId]);

  const refetch = useCallback(() => setRequestId((id) => id + 1), []);

  return { status, data, errorMessage, refetch };
};
