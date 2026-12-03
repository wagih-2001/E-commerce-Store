import { api } from '@/shared/api';
import type { ApiResponse } from '@/shared/api/types';

import type {
  AuthResponse,
  AuthSession,
  AuthUser,
  SignupDto,
  LoginDto,
  VerifyEmailDto,
  ResendOtpDto,
  GoogleLoginDto,
  ForgotPasswordDto,
  ResetPasswordDto
} from '../types/auth.types';

export const authService = {
  signup: async (data: SignupDto): Promise<void> => {
    await api.post<ApiResponse>('/auth/signup', data);
  },

  verifyEmail: async (data: VerifyEmailDto): Promise<void> => {
    await api.patch<ApiResponse>('/auth/verify-email', data);
  },

  resendOtp: async (data: ResendOtpDto): Promise<void> => {
    await api.patch<ApiResponse>('/auth/resend-otp', data);
  },

  login: async (data: LoginDto): Promise<AuthResponse> => {
    const { data: response } = await api.post<ApiResponse<AuthResponse>>(
      '/auth/login',
      data
    );

    if (!response.data) {
      throw new Error('Invalid login response');
    }

    return response.data;
  },

  googleLogin: async (data: GoogleLoginDto): Promise<AuthResponse> => {
    const { data: response } = await api.post<ApiResponse<AuthResponse>>(
      '/auth/google',
      data
    );

    if (!response.data) {
      throw new Error('Invalid Google login response');
    }

    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post<ApiResponse>('/auth/logout');
  },

  getProfile: async (): Promise<AuthUser> => {
    const { data: response } =
      await api.get<ApiResponse<AuthUser>>('/auth/profile');

    if (!response.data) {
      throw new Error('Invalid profile response');
    }

    return response.data;
  },

  forgotPassword: async (data: ForgotPasswordDto): Promise<void> => {
    await api.post<ApiResponse>('/auth/forgot-password', data);
  },

  resetPassword: async (data: ResetPasswordDto): Promise<void> => {
    await api.post<ApiResponse>('/auth/reset-password', data);
  },

  getSessions: async (): Promise<AuthSession[]> => {
    const { data: response } =
      await api.get<ApiResponse<AuthSession[]>>('/auth/sessions');

    if (!response.data) {
      throw new Error('Invalid sessions response');
    }

    return response.data;
  },

  logoutSession: async (sessionId: string): Promise<void> => {
    await api.delete<ApiResponse>(`/auth/sessions/${sessionId}`);
  },

  logoutAll: async (): Promise<void> => {
    await api.post<ApiResponse>('/auth/logout-all');
  },

  uploadProfilePic: async (file: File): Promise<AuthUser> => {
    const formData = new FormData();
    formData.append('file', file);

    const { data: response } = await api.patch<ApiResponse<AuthUser>>(
      '/auth/profile-pic',
      formData
    );

    if (!response.data?._id) {
      throw new Error('Invalid profile picture response');
    }

    return response.data;
  }
};
