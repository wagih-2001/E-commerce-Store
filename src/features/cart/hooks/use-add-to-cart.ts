import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService, type AddToCartPayload } from '../services/cart.service';

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddToCartPayload) => cartService.addToCart(payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['cart']
      });
    }
  });
}
