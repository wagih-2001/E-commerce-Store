import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';

import { tokenStore } from './token';
import { refreshAccessToken } from './refresh';
import { useAuthStore } from '@/features/auth/store/auth.store';

type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

const excludedRefreshEndpoints = [
  '/auth/signup',
  '/auth/verify-email',
  '/auth/resend-otp',
  '/auth/login',
  '/auth/google',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/refresh-token'
];

function shouldSkipRefresh(url?: string) {
  if (!url) return false;

  return excludedRefreshEndpoints.some(endpoint => url.includes(endpoint));
}

api.interceptors.request.use(config => {
  const token = tokenStore.get();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  response => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as RetryConfig | undefined;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    if (shouldSkipRefresh(originalRequest.url) || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const newToken = await refreshAccessToken();

      tokenStore.set(newToken);

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      const refreshUnauthorized =
        axios.isAxiosError(refreshError) &&
        refreshError.response?.status === 401;

      if (refreshUnauthorized) {
        useAuthStore.getState().clearAuth();

        if (typeof window !== 'undefined') {
          window.location.replace('/login');
        }
      }

      return Promise.reject(refreshError);
    }
  }
);

export default api;
