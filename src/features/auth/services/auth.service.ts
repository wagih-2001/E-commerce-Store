import { api } from '@/shared/api';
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
  signup: async (data: SignupDto) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  verifyEmail: async (data: VerifyEmailDto) => {
    const response = await api.patch('/auth/verify-email', data);
    return response.data;
  },

  resendOtp: async (data: ResendOtpDto) => {
    const response = await api.patch('/auth/resend-otp', data);
    return response.data;
  },

  login: async (data: LoginDto): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data.data;
  },

  googleLogin: async (data: GoogleLoginDto): Promise<AuthResponse> => {
    const response = await api.post('/auth/google', data);
    return response.data.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  refreshToken: async (): Promise<AuthResponse> => {
    const response = await api.post('/auth/refresh-token');
    return response.data.data;
  },

  getProfile: async (): Promise<AuthUser> => {
    const response = await api.get('/auth/profile');
    return response.data.data;
  },

  forgotPassword: async (data: ForgotPasswordDto) => {
    const response = await api.post('/auth/forgot-password', data);
    return response.data;
  },

  resetPassword: async (data: ResetPasswordDto) => {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  },

  getSessions: async (): Promise<AuthSession[]> => {
    const response = await api.get('/auth/sessions');
    return response.data.data;
  },

  logoutSession: async (sessionId: string) => {
    const response = await api.delete(`/auth/sessions/${sessionId}`);
    return response.data;
  },

  logoutAll: async () => {
    const response = await api.post('/auth/logout-all');
    return response.data;
  },

  uploadProfilePic: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.patch('/auth/profile-pic', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data.data;
  }
};
