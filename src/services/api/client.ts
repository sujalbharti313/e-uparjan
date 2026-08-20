// ============================================================
// e-Uparjan Sprint 6 — Centralized API Client
// All API calls go through this client.
// Mock data fallback is used when the API is unavailable.
// ============================================================

/// <reference types="vite/client" />

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:8000/api/v1';

export interface ApiResponse<T> {
  success: boolean;
  data?:   T;
  error?:  { code: string; message: string };
}

export interface PaginatedResponse<T> {
  success: boolean;
  data:    T[];
  meta: {
    page:        number;
    page_size:   number;
    total:       number;
    total_pages: number;
  };
}

// ─── Core fetch wrapper ───────────────────────────────────────

async function apiFetch<T>(
  path:    string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return {
      success: false,
      error: body.detail ?? { code: `HTTP_${res.status}`, message: res.statusText },
    };
  }
  return res.json();
}

// ─── Generic paged fetch ─────────────────────────────────────

async function apiPagedFetch<T>(
  path:    string,
  params?: Record<string, string | number>,
): Promise<PaginatedResponse<T>> {
  const qs  = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
  const url = `${API_BASE}${path}${qs}`;
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' } });
  if (!res.ok) {
    return { success: false, data: [], meta: { page: 1, page_size: 20, total: 0, total_pages: 0 } };
  }
  return res.json();
}

export const apiClient = { apiFetch, apiPagedFetch, API_BASE };
