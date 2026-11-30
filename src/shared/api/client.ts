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

    const isRefreshRequest = originalRequest.url?.includes(
      '/auth/refresh-token'
    );

    if (isRefreshRequest || originalRequest._retry) {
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

      // Invalidate auth only when the refresh session
      // is explicitly rejected by the backend.
      if (refreshUnauthorized) {
        useAuthStore.getState().clearAuth();

        if (typeof window !== 'undefined') {
          window.location.replace('/login');
        }
      }

      // Network errors and 5xx errors should not
      // automatically destroy the local auth state.
      return Promise.reject(refreshError);
    }
  }
);

export default api;
