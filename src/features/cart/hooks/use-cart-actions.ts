'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService } from '../services/cart.service';
import { queryKeys } from '@/shared/api/query-keys';

export function useCartActions() {
  const queryClient = useQueryClient();
  const invalidateCart = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });

  const updateQuantity = useMutation({
    mutationFn: ({ productId, quantity }: { productId: string; quantity: number }) =>
      cartService.updateQuantity(productId, quantity),
    onSuccess: invalidateCart
  });

  const removeItem = useMutation({
    mutationFn: (productId: string) => cartService.removeItem(productId),
    onSuccess: invalidateCart
  });

  const clearCart = useMutation({
    mutationFn: (productIds: string[]) => cartService.clearCart(productIds),
    onSettled: invalidateCart
  });

  return { updateQuantity, removeItem, clearCart };
}
