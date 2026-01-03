export { default as apiClient } from './client';
export { authApi, type LoginResponse, type RefreshResponse } from './auth';
export { userApi, type UserProfile } from './user';
export {
  matchesApi,
  type CreateMatchDto,
  type UpdateScoreDto,
  type CompleteSetDto,
  type FinishMatchDto,
  type Match,
} from './matches';
