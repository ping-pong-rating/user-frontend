import apiClient from './client';

export interface UserProfile {
  id: number;
  nickname: string | null;
  tier: number | null;
  isProfileCompleted: boolean;
}

export const userApi = {
  getMe: async (): Promise<UserProfile> => {
    const response = await apiClient.get<UserProfile>('/user/me');
    return response.data;
  },

  updateProfile: async (
    nickname: string,
    tier: number
  ): Promise<UserProfile> => {
    const response = await apiClient.patch<UserProfile>('/user/profile', {
      nickname,
      tier,
    });
    return response.data;
  },
};
