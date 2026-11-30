import { z } from 'zod';

export const verifyEmailSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  confirmEmailOTP: z.string().trim().min(1, 'Verification code is required')
});

export type VerifyEmailFormValues = z.infer<typeof verifyEmailSchema>;
