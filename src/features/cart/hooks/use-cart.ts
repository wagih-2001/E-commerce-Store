'use client';

import { useQuery } from '@tanstack/react-query';
import { cartService } from '../services/cart.service';
import { queryKeys } from '@/shared/api/query-keys';
import { useAuthStore } from '@/features/auth/store/auth.store';

export function useCart() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const isInitialized = useAuthStore(state => state.isInitialized);

  return useQuery({
    queryKey: queryKeys.cart.all,
    queryFn: () => cartService.getCart(),
    enabled: isInitialized && isAuthenticated,
    retry: false
  });
}
