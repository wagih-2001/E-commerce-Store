'use client';

import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import type { ResendOtpDto } from '../types/auth.types';

export function useResendOtp() {
  return useMutation({
    mutationFn: (data: ResendOtpDto) => authService.resendOtp(data)
  });
}
