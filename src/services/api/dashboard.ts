// ============================================================
// e-Uparjan Sprint 6 — Dashboard API Service
// ============================================================

import { apiClient, type ApiResponse } from './client';

export interface GovernmentDashboardSummary {
  total_farmers:          number;
  approved_farmers:       number;
  pending_farmers:        number;
  total_centres:          number;
  active_centres:         number;
  total_schedules:        number;
  assigned_schedules:     number;
  completed_schedules:    number;
  total_tokens:           number;
  completed_tokens:       number;
  total_transactions:     number;
  completed_transactions: number;
  season:                 string;
  last_updated:           string;
}

export interface CentreDashboardSummary {
  centre_id:          string;
  centre_name:        string;
  district:           string;
  date:               string;
  total_capacity:     number;
  allocated_capacity: number;
  remaining_capacity: number;
  utilization_pct:    number;
  capacity_status:    string;
  scheduled_farmers:  number;
  arrived_farmers:    number;
  waiting_farmers:    number;
  in_procurement:     number;
  completed:          number;
  not_arrived:        number;
}

export interface FarmerDashboardData {
  registration_id:      string;
  full_name:            string;
  district:             string;
  village:              string;
  registration_status:  string;
  crop_name?:           string;
  season?:              string;
  estimated_quantity?:  number;
  preferred_centres:    Array<{ priority: number; centre_id: string; centre_name: string | null }>;
  schedule?:            Record<string, unknown> | null;
  token?:               Record<string, unknown> | null;
  procurement?:         Record<string, unknown> | null;
  unread_notifications: number;
}

export const dashboardApi = {
  getGovernmentSummary: (): Promise<ApiResponse<GovernmentDashboardSummary>> =>
    apiClient.apiFetch<GovernmentDashboardSummary>('/dashboard/government/summary'),

  getCentreSummary: (centreId: string, date?: string): Promise<ApiResponse<CentreDashboardSummary>> =>
    apiClient.apiFetch<CentreDashboardSummary>(
      `/dashboard/centre/${centreId}/summary${date ? `?date=${date}` : ''}`
    ),

  getFarmerDashboard: (farmerId: string): Promise<ApiResponse<FarmerDashboardData>> =>
    apiClient.apiFetch<FarmerDashboardData>(`/dashboard/farmer/${farmerId}`),
};
