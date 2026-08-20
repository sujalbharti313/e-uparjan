// ============================================================
// e-Uparjan Sprint 6 — Notifications API Service
// ============================================================

import { apiClient, type ApiResponse } from './client';

export interface NotificationOut {
  id:                string;
  farmer_id:         string;
  title:             string;
  message:           string;
  notification_type: string;
  is_read:           boolean;
  created_at:        string;
}

export const notificationsApi = {
  listForFarmer: (farmerId: string, page = 1, pageSize = 20): Promise<ApiResponse<NotificationOut[]>> =>
    apiClient.apiFetch<NotificationOut[]>(
      `/notifications/farmers/${farmerId}?page=${page}&page_size=${pageSize}`
    ),

  markRead: (notificationId: string): Promise<ApiResponse<NotificationOut>> =>
    apiClient.apiFetch<NotificationOut>(`/notifications/${notificationId}/read`, {
      method: 'PUT',
    }),

  create: (data: { farmer_id: string; title: string; message: string; notification_type: string }):
    Promise<ApiResponse<NotificationOut>> =>
    apiClient.apiFetch<NotificationOut>('/notifications', {
      method: 'POST',
      body:   JSON.stringify(data),
    }),
};
