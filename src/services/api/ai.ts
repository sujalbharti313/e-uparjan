// ============================================================
// e-Uparjan Sprint 8 — AI Scheduling API Service
// Wraps Sprint 7 AI engine endpoints for frontend use.
// ============================================================

import { apiClient, type ApiResponse } from './client';

export interface AIRecommendationRequest {
  farmer_id:    string;
  primary_date: string;  // YYYY-MM-DD
}

export interface ComponentScores {
  preference_score:   number;
  capacity_score:     number;
  load_balance_score: number;
  date_score:         number;
  final_score:        number;
}

export interface CandidateAnalysis {
  centre_id:          string;
  centre_name:        string;
  primary_date:       string;
  priority:           number;
  remaining_capacity: number;
  utilization_pct:    number;
  status:             'FEASIBLE' | 'INFEASIBLE' | 'REJECTED';
  final_score:        number | null;
  component_scores:   ComponentScores | null;
}

export interface RejectedCandidate {
  centre_id:    string;
  centre_name:  string;
  primary_date: string;
  status:       string;
  reason:       string;
}

export interface AIRecommendation {
  farmer_id:               string;
  farmer_name:             string;
  is_feasible:             boolean;
  recommended_centre_id:   string | null;
  recommended_centre_name: string | null;
  recommended_date:        string | null;
  buffer_day_1:            string | null;
  buffer_day_2:            string | null;
  reporting_start_time:    string;
  reporting_end_time:      string;
  final_score:             number;
  confidence:              'HIGH' | 'MEDIUM' | 'LOW';
  reasons:                 string[];
  component_scores:        ComponentScores | null;
  candidate_analysis:      CandidateAnalysis[];
  rejected_candidates:     RejectedCandidate[];
  engine_version:          string;
  disclaimer:              string;
}

export interface SimulationResult {
  mode:           'simulation';
  note?:          string;
  recommendation: AIRecommendation;
}

export const aiApi = {
  /** Simulate scheduling — read-only, no DB changes */
  simulate: (data: AIRecommendationRequest): Promise<ApiResponse<SimulationResult>> =>
    apiClient.apiFetch<SimulationResult>('/ai/scheduling/simulate', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),

  /** Recommend — same as simulate, returns full analysis */
  recommend: (data: AIRecommendationRequest): Promise<ApiResponse<SimulationResult>> =>
    apiClient.apiFetch<SimulationResult>('/ai/scheduling/recommend', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),

  /** Accept — creates schedule (use workflow.acceptRecommendation instead for full flow) */
  accept: (data: AIRecommendationRequest & { user_id?: string }): Promise<ApiResponse<unknown>> =>
    apiClient.apiFetch('/ai/scheduling/accept', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),
};
