import apiClient from './client';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: number;
    nickname: string | null;
    tier: number | null;
  };
  needsProfileSetup: boolean;
}

export interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
}

export const authApi = {
  login: async (id: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', {
      id,
      password,
    });
    return response.data;
  },

  kakaoLogin: async (code: string): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/kakao', {
      code,
    });
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<RefreshResponse> => {
    const response = await apiClient.post<RefreshResponse>('/auth/refresh', {
      refreshToken,
    });
    return response.data;
  },
};
