// ============================================================
// e-Uparjan Sprint 8 — API Services Barrel Export (updated)
// ============================================================

export { apiClient }              from './client';
export { farmersApi }             from './farmers';
export { centresApi }             from './centres';
export { schedulesApi, tokensApi, queueApi, procurementApi } from './schedules';
export { notificationsApi }       from './notifications';
export { dashboardApi }           from './dashboard';
export { workflowApi }            from './workflow';
export { aiApi }                  from './ai';

export type { ApiResponse, PaginatedResponse }   from './client';
export type { FarmerOut, FarmerCreate }          from './farmers';
export type { CentreOut, CapacityOut }           from './centres';
export type { NotificationOut }                  from './notifications';
export type {
  GovernmentDashboardSummary,
  CentreDashboardSummary,
  FarmerDashboardData,
}  from './dashboard';
export type { AIRecommendation, SimulationResult, AIRecommendationRequest } from './ai';
export type { ScheduleResult, FarmerLifecycle }  from './workflow';
