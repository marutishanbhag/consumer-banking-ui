import { apiService } from './api';
import type { User, LoginCredentials, AuthResponse } from '../types';

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  }

  async logout(): Promise<void> {
    await apiService.post('/auth/logout');
  }

  async getCurrentUser(): Promise<User> {
    const response = await apiService.get<User>('/auth/me');
    return response.data;
  }

  async forgotPassword(email: string): Promise<void> {
    await apiService.post('/auth/forgot-password', { email });
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await apiService.post('/auth/reset-password', { token, newPassword });
  }

  async verifyMFA(code: string): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/mfa/verify', { code });
    return response.data;
  }
}

export const authService = new AuthService();
