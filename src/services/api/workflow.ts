// ============================================================
// e-Uparjan Sprint 8 — Workflow Integration API Service
// Covers the end-to-end lifecycle routes added in Sprint 8.
// ============================================================

import { apiClient, type ApiResponse } from './client';

export interface AcceptRecommendationRequest {
  farmer_id:    string;
  primary_date: string;   // YYYY-MM-DD
  user_id?:     string;
}

export interface RejectRecommendationRequest {
  farmer_id:    string;
  primary_date: string;
  reason?:      string;
  user_id?:     string;
}

export interface ScheduleResult {
  schedule_id:       string;
  farmer_id:         string;
  centre_name:       string;
  primary_date:      string;
  buffer_day_1:      string;
  buffer_day_2:      string;
  reporting_start:   string;
  reporting_end:     string;
  schedule_status:   string;
  assignment_source: string;
  final_score:       number;
  confidence:        string;
}

export interface FarmerLifecycle {
  farmer:             { id: string; registration_id: string; full_name: string; district: string; registration_status: string };
  crop?:              { crop_name: string; estimated_quantity: number } | null;
  preferred_centres:  Array<{ priority: number; centre_name: string | null }>;
  schedule?:          { schedule_id: string; centre_name: string | null; primary_date: string; buffer_day_1: string; buffer_day_2: string; status: string; source: string } | null;
  token?:             { token_number: string; status: string } | null;
  procurement?:       { status: string; quantity_mt: number; completed_at: string | null } | null;
  unread_notifications: number;
}

export const workflowApi = {
  /** Accept AI recommendation — creates schedule + updates capacity */
  acceptRecommendation: (data: AcceptRecommendationRequest): Promise<ApiResponse<ScheduleResult>> =>
    apiClient.apiFetch<ScheduleResult>('/workflow/accept-recommendation', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),

  /** Reject AI recommendation — no schedule created */
  rejectRecommendation: (data: RejectRecommendationRequest): Promise<ApiResponse<{ message: string }>> =>
    apiClient.apiFetch('/workflow/reject-recommendation', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),

  /** Generate token for an assigned schedule */
  generateToken: (scheduleId: string): Promise<ApiResponse<{ token_id: string; token_number: string; token_status: string }>> =>
    apiClient.apiFetch(`/workflow/generate-token/${scheduleId}`, { method: 'POST' }),

  /** Mark farmer as arrived at centre */
  markArrived: (tokenId: string, userId?: string): Promise<ApiResponse<{ token_status: string; queue_position: number }>> =>
    apiClient.apiFetch(`/workflow/mark-arrived/${tokenId}`, {
      method: 'POST',
      body:   JSON.stringify({ token_id: tokenId, user_id: userId }),
    }),

  /** Call a farmer's token */
  callToken: (tokenId: string, userId?: string): Promise<ApiResponse<{ token_status: string }>> =>
    apiClient.apiFetch(`/workflow/call-token/${tokenId}`, {
      method: 'POST',
      body:   JSON.stringify({ token_id: tokenId, user_id: userId }),
    }),

  /** Start procurement */
  startProcurement: (data: { token_id: string; schedule_id: string; user_id?: string }): Promise<ApiResponse<{ transaction_id: string; transaction_status: string }>> =>
    apiClient.apiFetch('/workflow/start-procurement', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),

  /** Complete procurement — updates all related records */
  completeProcurement: (data: {
    token_id: string; schedule_id: string; transaction_id: string;
    quantity_mt: number; user_id?: string;
  }): Promise<ApiResponse<{ transaction_status: string; token_status: string; quantity_mt: number }>> =>
    apiClient.apiFetch('/workflow/complete-procurement', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),

  /** Get complete lifecycle status for one farmer */
  getFarmerLifecycle: (farmerId: string): Promise<ApiResponse<FarmerLifecycle>> =>
    apiClient.apiFetch<FarmerLifecycle>(`/workflow/farmer-lifecycle/${farmerId}`),
};
