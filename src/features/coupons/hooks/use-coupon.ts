'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { couponService } from '../services/coupon.service';

export function useCoupon() {
  const queryClient = useQueryClient();
  const refreshCart = () => queryClient.invalidateQueries({ queryKey: ['cart'] });
  const apply = useMutation({ mutationFn: couponService.apply, onSuccess: refreshCart });
  const remove = useMutation({ mutationFn: couponService.remove, onSuccess: refreshCart });
  return { apply, remove };
}
