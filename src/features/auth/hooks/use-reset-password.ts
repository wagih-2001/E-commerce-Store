'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { authService } from '../services/auth.service';
import type { ResetPasswordDto } from '../types/auth.types';

export function useResetPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: ResetPasswordDto) => authService.resetPassword(data),

    onSuccess: () => {
      router.replace('/login?passwordReset=true');
    }
  });
}
