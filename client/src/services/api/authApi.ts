import { apiClient } from './client';
import type { AuthResponse } from '../../types';

export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    return data;
  },

  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('/auth/register', {
      name,
      email,
      password,
    });
    return data;
  },

  async googleAuth(credential: string): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('/auth/google', {
      credential,
    });
    return data;
  },
};
