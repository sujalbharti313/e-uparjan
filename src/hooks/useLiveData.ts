// ============================================================
// e-Uparjan Sprint 8 — Live Data Hooks
// Fetch real data from the Sprint 6/7/8 backend.
// Falls back gracefully to null when backend is unavailable.
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { dashboardApi }  from '@/services/api/dashboard';
import { centresApi }    from '@/services/api/centres';
import { workflowApi }   from '@/services/api/workflow';
import type {
  GovernmentDashboardSummary,
  CentreDashboardSummary,
  FarmerDashboardData,
} from '@/services/api/dashboard';
import type { FarmerLifecycle } from '@/services/api/workflow';

// ─── Generic fetch state ──────────────────────────────────────

export type FetchState<T> = {
  data:       T | null;
  isLoading:  boolean;
  error:      string | null;
  refetch:    () => void;
};

function useFetch<T>(fetcher: () => Promise<{ success: boolean; data?: T }>): FetchState<T> {
  const [data,      setData]      = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error,     setError]     = useState<string | null>(null);
  const [tick,      setTick]      = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetcher()
      .then((res) => {
        if (cancelled) return;
        if (res.success && res.data !== undefined) {
          setData(res.data);
        } else {
          setError('Received an unsuccessful response from the server.');
        }
      })
      .catch((err) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : 'Network error';
        // Treat connection refused as "backend unavailable" — not an error state
        if (msg.includes('fetch') || msg.includes('Failed to fetch') || msg.includes('ERR_')) {
          setData(null);   // null → components show mock/empty state
          setError(null);
        } else {
          setError(msg);
        }
      })
      .finally(() => { if (!cancelled) setIsLoading(false); });

    return () => { cancelled = true; };
  }, [tick]); // eslint-disable-line react-hooks/exhaustive-deps

  return { data, isLoading, error, refetch };
}

// ─── Government Dashboard ─────────────────────────────────────

export function useGovernmentDashboard(): FetchState<GovernmentDashboardSummary> {
  return useFetch(() => dashboardApi.getGovernmentSummary());
}

// ─── Centre Dashboard ─────────────────────────────────────────

export function useCentreDashboard(
  centreId: string,
  date?: string,
): FetchState<CentreDashboardSummary> {
  const [data,      setData]      = useState<CentreDashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error,     setError]     = useState<string | null>(null);
  const [tick,      setTick]      = useState(0);
  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!centreId) { setIsLoading(false); return; }
    let cancelled = false;
    setIsLoading(true);
    dashboardApi.getCentreSummary(centreId, date)
      .then((res) => {
        if (cancelled) return;
        if (res.success && res.data) setData(res.data);
      })
      .catch(() => { if (!cancelled) setData(null); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, [centreId, date, tick]);

  return { data, isLoading, error, refetch };
}

// ─── Farmer Dashboard ─────────────────────────────────────────

export function useFarmerDashboard(farmerId: string): FetchState<FarmerDashboardData> {
  const [data,      setData]      = useState<FarmerDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error,     setError]     = useState<string | null>(null);
  const [tick,      setTick]      = useState(0);
  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!farmerId) { setIsLoading(false); return; }
    let cancelled = false;
    setIsLoading(true);
    dashboardApi.getFarmerDashboard(farmerId)
      .then((res) => {
        if (cancelled) return;
        if (res.success && res.data) setData(res.data);
      })
      .catch(() => { if (!cancelled) setData(null); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, [farmerId, tick]);

  return { data, isLoading, error, refetch };
}

// ─── Farmer Lifecycle ─────────────────────────────────────────

export function useFarmerLifecycle(farmerId: string): FetchState<FarmerLifecycle> {
  return useFetch(() => workflowApi.getFarmerLifecycle(farmerId));
}
