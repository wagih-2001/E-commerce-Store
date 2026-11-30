'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const clearAuth = useAuthStore(state => state.clearAuth);

  return useMutation({
    mutationFn: authService.logout,

    onSettled: () => {
      clearAuth();

      queryClient.clear();

      router.replace('/login');
    }
  });
}
