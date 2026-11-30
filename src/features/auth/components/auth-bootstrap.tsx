'use client';

import { useEffect } from 'react';
import { refreshAccessToken } from '@/shared/api/refresh';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

export function AuthBootstrap() {
  const setToken = useAuthStore(state => state.setToken);
  const setUser = useAuthStore(state => state.setUser);
  const clearAuth = useAuthStore(state => state.clearAuth);
  const setInitialized = useAuthStore(state => state.setInitialized);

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
      } catch (error) {
        console.error('[AuthBootstrap] Initialization failed', error);

        if (!cancelled) {
          clearAuth();
        }
      } finally {
        if (!cancelled) {
          console.log('[AuthBootstrap] Setting initialized = true');

          setInitialized(true);
        }
      }
    }

    initializeAuth();

    return () => {
      cancelled = true;
    };
  }, [setToken, setUser, clearAuth, setInitialized]);

  return null;
}
