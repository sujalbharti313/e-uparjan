// ============================================================
// e-Uparjan Sprint 6 — Centre API Service
// ============================================================

import { apiClient, type ApiResponse } from './client';

export interface CentreOut {
  id:                 string;
  centre_code:        string;
  centre_name:        string;
  district:           string;
  tehsil:             string;
  address:            string;
  contact_number?:    string;
  operational_status: string;
  created_at:         string;
}

export interface CapacityOut {
  id:                 string;
  centre_id:          string;
  date:               string;
  total_capacity:     number;
  allocated_capacity: number;
  remaining_capacity: number;
  capacity_status:    string;
}

export const centresApi = {
  list: (page = 1, pageSize = 50) =>
    apiClient.apiPagedFetch<CentreOut>('/centres', { page, page_size: pageSize }),

  getById: (centreId: string): Promise<ApiResponse<CentreOut>> =>
    apiClient.apiFetch<CentreOut>(`/centres/${centreId}`),

  getCapacity: (centreId: string, date?: string): Promise<ApiResponse<CapacityOut[]>> =>
    apiClient.apiFetch<CapacityOut[]>(
      `/centres/${centreId}/capacity${date ? `?date=${date}` : ''}`
    ),
};
