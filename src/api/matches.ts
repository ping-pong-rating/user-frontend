import apiClient from './client';

export interface CreateMatchDto {
  opponentNickname?: string;
  opponentTier?: number;
  totalSets: number;
  pointsPerSet: number;
}

export interface UpdateScoreDto {
  myScore: number;
  opponentScore: number;
}

export interface CompleteSetDto {
  setNumber: number;
  myScore: number;
  opponentScore: number;
}

export interface FinishMatchDto {
  winnerId?: number;
}

export interface Match {
  id: string;
  userId: number;
  opponentNickname: string | null;
  opponentTier: number | null;
  totalSets: number;
  pointsPerSet: number;
  currentSet: number;
  myScore: number;
  opponentScore: number;
  sets: Array<{
    setNumber: number;
    myScore: number;
    opponentScore: number;
  }>;
  status: 'in_progress' | 'completed' | 'abandoned';
  winnerId: number | null;
  createdAt: string;
  updatedAt: string;
}

export const matchesApi = {
  create: async (data: CreateMatchDto): Promise<Match> => {
    const response = await apiClient.post<Match>('/matches', data);
    return response.data;
  },

  getRecent: async (limit?: number): Promise<Match[]> => {
    const response = await apiClient.get<Match[]>('/matches/recent', {
      params: { limit },
    });
    return response.data;
  },

  getOne: async (id: string): Promise<Match> => {
    const response = await apiClient.get<Match>(`/matches/${id}`);
    return response.data;
  },

  updateScore: async (id: string, data: UpdateScoreDto): Promise<Match> => {
    const response = await apiClient.patch<Match>(`/matches/${id}/score`, data);
    return response.data;
  },

  completeSet: async (id: string, data: CompleteSetDto): Promise<Match> => {
    const response = await apiClient.post<Match>(
      `/matches/${id}/sets/complete`,
      data
    );
    return response.data;
  },

  finish: async (id: string, data: FinishMatchDto): Promise<Match> => {
    const response = await apiClient.patch<Match>(`/matches/${id}/finish`, data);
    return response.data;
  },

  abandon: async (id: string): Promise<void> => {
    await apiClient.delete(`/matches/${id}`);
  },
};
