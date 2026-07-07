/**
 * Authentication API service.
 * Handles all auth-related HTTP requests.
 */

import { api, ApiResponse } from './api';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: string;
  isActive: boolean;
  isEmailVerified: boolean;
  twoFactorEnabled: boolean;
  companyId?: string;
  company?: {
    id: string;
    name: string;
    logo?: string;
    currency: string;
  };
  lastLoginAt?: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  expiresIn: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  companyName: string;
  phone?: string;
}

export const authApi = {
  login: (email: string, password: string, rememberMe = false) =>
    api.post<ApiResponse<LoginResponse>>('/auth/login', { email, password, rememberMe }),

  register: (data: RegisterData) =>
    api.post<ApiResponse<LoginResponse & { company: { id: string; name: string } }>>('/auth/register', data),

  logout: () => api.post('/auth/logout'),

  getProfile: () => api.get<ApiResponse<User>>('/auth/profile'),

  forgotPassword: (email: string) =>
    api.post<ApiResponse<{ message: string }>>('/auth/forgot-password', { email }),

  resetPassword: (token: string, password: string) =>
    api.post<ApiResponse<{ message: string }>>('/auth/reset-password', { token, password }),

  changePassword: (currentPassword: string, newPassword: string) =>
    api.post<ApiResponse<{ message: string }>>('/auth/change-password', { currentPassword, newPassword }),

  verifyEmail: (token: string) =>
    api.post<ApiResponse<{ message: string }>>('/auth/verify-email', { token }),
};
