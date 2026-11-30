'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '../services/auth.service';
import type { VerifyEmailDto } from '../types/auth.types';

export function useVerifyEmail() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: VerifyEmailDto) => authService.verifyEmail(data),

    onSuccess: () => {
      router.replace('/login?verified=true');
    }
  });
}
