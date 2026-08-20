// ============================================================
// e-Uparjan Sprint 6 — Farmer API Service
// ============================================================

import { apiClient, type ApiResponse, type PaginatedResponse } from './client';

export interface FarmerOut {
  id:                  string;
  registration_id:     string;
  full_name:           string;
  father_name:         string;
  gender:              string;
  date_of_birth:       string;
  mobile_number:       string;
  district:            string;
  tehsil:              string;
  village:             string;
  address:             string;
  registration_date:   string;
  registration_status: string;
  created_at:          string;
}

export interface FarmerCreate {
  full_name:    string;
  father_name:  string;
  gender:       string;
  date_of_birth:string;
  mobile_number:string;
  district:     string;
  tehsil:       string;
  village:      string;
  address:      string;
  land: {
    survey_number:   string;
    land_area:       string;
    ownership_type:  string;
    irrigation_type: string;
    district:        string;
    tehsil:          string;
    village:         string;
  };
  crop: {
    crop_name:          string;
    season:             string;
    cultivated_area:    string;
    estimated_quantity: string;
  };
  preferred_centres: Array<{ centre_id: string; priority: number }>;
}

export const farmersApi = {
  list: (page = 1, pageSize = 20) =>
    apiClient.apiPagedFetch<FarmerOut>('/farmers', { page, page_size: pageSize }),

  getById: (farmerId: string): Promise<ApiResponse<FarmerOut>> =>
    apiClient.apiFetch<FarmerOut>(`/farmers/${farmerId}`),

  create: (data: FarmerCreate): Promise<ApiResponse<FarmerOut>> =>
    apiClient.apiFetch<FarmerOut>('/farmers', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),

  update: (farmerId: string, data: Partial<FarmerOut>): Promise<ApiResponse<FarmerOut>> =>
    apiClient.apiFetch<FarmerOut>(`/farmers/${farmerId}`, {
      method: 'PUT',
      body:   JSON.stringify(data),
    }),

  getPreferredCentres: (farmerId: string) =>
    apiClient.apiFetch<Array<{ id: string; priority: number; centre_id: string; centre_name: string }>>(
      `/farmers/${farmerId}/preferred-centres`
    ),
};
