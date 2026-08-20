// ============================================================
// e-Uparjan Sprint 6 — Schedule / Token / Queue / Procurement API Services
// ============================================================

import { apiClient, type ApiResponse } from './client';

export const schedulesApi = {
  list: (params?: Record<string, string>) =>
    apiClient.apiFetch<unknown[]>(`/schedules${params ? '?' + new URLSearchParams(params).toString() : ''}`),

  getById: (id: string) => apiClient.apiFetch<unknown>(`/schedules/${id}`),

  create: (data: unknown) =>
    apiClient.apiFetch<unknown>('/schedules', { method: 'POST', body: JSON.stringify(data) }),

  update: (id: string, data: unknown) =>
    apiClient.apiFetch<unknown>(`/schedules/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};

export const tokensApi = {
  list: (params?: Record<string, string>) =>
    apiClient.apiFetch<unknown[]>(`/tokens${params ? '?' + new URLSearchParams(params).toString() : ''}`),

  getById: (id: string) => apiClient.apiFetch<unknown>(`/tokens/${id}`),

  create: (data: unknown) =>
    apiClient.apiFetch<unknown>('/tokens', { method: 'POST', body: JSON.stringify(data) }),

  updateStatus: (id: string, tokenStatus: string) =>
    apiClient.apiFetch<unknown>(`/tokens/${id}/status`, {
      method: 'PUT', body: JSON.stringify({ token_status: tokenStatus }),
    }),
};

export const queueApi = {
  getCentreQueue: (centreId: string, date?: string) =>
    apiClient.apiFetch<unknown[]>(
      `/centres/${centreId}/queue${date ? `?date=${date}` : ''}`
    ),

  create: (data: unknown) =>
    apiClient.apiFetch<unknown>('/queue', { method: 'POST', body: JSON.stringify(data) }),

  update: (id: string, data: unknown) =>
    apiClient.apiFetch<unknown>(`/queue/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};

export const procurementApi = {
  list: (params?: Record<string, string>) =>
    apiClient.apiFetch<unknown[]>(`/procurement${params ? '?' + new URLSearchParams(params).toString() : ''}`),

  getById: (id: string) => apiClient.apiFetch<unknown>(`/procurement/${id}`),

  create: (data: unknown) =>
    apiClient.apiFetch<unknown>('/procurement', { method: 'POST', body: JSON.stringify(data) }),

  updateStatus: (id: string, transactionStatus: string) =>
    apiClient.apiFetch<unknown>(`/procurement/${id}/status`, {
      method: 'PUT', body: JSON.stringify({ transaction_status: transactionStatus }),
    }),
};
