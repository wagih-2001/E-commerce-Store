'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { authService } from '../services/auth.service';
import type { ForgotPasswordDto } from '../types/auth.types';

export function useForgotPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: ForgotPasswordDto) => authService.forgotPassword(data),

    onSuccess: (_, variables) => {
      router.push(
        `/reset-password?email=${encodeURIComponent(variables.email)}`
      );
    }
  });
}
