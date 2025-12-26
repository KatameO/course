import axios from '@/lib/axios';
import type { AuthResponse, CheckAuthResponse } from '@/types';

export const authApi = {
  login: async (username: string, password: string): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>('/login', {
      username,
      password
    });
    return response.data;
  },

  register: async (username: string, password: string): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>('/register', {
      username,
      password
    });
    return response.data;
  },

  checkAuth: async (): Promise<CheckAuthResponse> => {
    const response = await axios.get<CheckAuthResponse>('/check-auth');
    return response.data;
  },

  logout: async (): Promise<void> => {
    await axios.post('/logout');
  },
};
