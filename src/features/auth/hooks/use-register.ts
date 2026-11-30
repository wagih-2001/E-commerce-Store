'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '../services/auth.service';
import type { SignupDto } from '../types/auth.types';

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: SignupDto) => authService.signup(data),

    onSuccess: (_, variables) => {
      router.push(`/verify-email?email=${encodeURIComponent(variables.email)}`);
    }
  });
}
