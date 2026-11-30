import { z } from 'zod';

export const resetPasswordSchema = z
  .object({
    email: z.string().trim().email('Please enter a valid email address'),
    otp: z.string().trim().min(1, 'Verification code is required'),
    newPassword: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(20, 'Password must not exceed 20 characters'),
    confirmPassword: z.string()
  })
  .refine(data => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
