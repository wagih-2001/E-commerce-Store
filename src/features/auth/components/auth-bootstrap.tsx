'use client';

import { useEffect } from 'react';
import axios from 'axios';

import { refreshAccessToken } from '@/shared/api/refresh';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

export function AuthBootstrap() {
  const setToken = useAuthStore(state => state.setToken);
  const setUser = useAuthStore(state => state.setUser);
  const clearAuth = useAuthStore(state => state.clearAuth);
  const setInitialized = useAuthStore(state => state.setInitialized);
  const setBootstrapError = useAuthStore(state => state.setBootstrapError);

  useEffect(() => {
    let cancelled = false;

    async function initializeAuth() {
      try {
        const token = await refreshAccessToken();

        if (cancelled) return;

        setToken(token);

        const user = await authService.getProfile();

        if (cancelled) return;

        setUser(user);
        setBootstrapError(false);
      } catch (error) {
        if (cancelled) return;

        const isUnauthorized =
          axios.isAxiosError(error) && error.response?.status === 401;

        if (isUnauthorized) {
          clearAuth();
          setBootstrapError(false);
        } else {
          // Preserve the distinction between an expired session
          // and a temporary network/server failure.
          setBootstrapError(true);
        }

        console.error('[AuthBootstrap]', error);
      } finally {
        if (!cancelled) {
          setInitialized(true);
        }
      }
    }

    initializeAuth();

    return () => {
      cancelled = true;
    };
  }, [setToken, setUser, clearAuth, setInitialized, setBootstrapError]);

  return null;
}
