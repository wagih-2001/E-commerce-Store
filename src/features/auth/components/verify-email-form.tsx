'use client';

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'next/navigation';

import {
  verifyEmailSchema,
  type VerifyEmailFormValues
} from '../schemas/verify-email.schema';

import { useVerifyEmail } from '../hooks/use-verify-email';
import { useResendOtp } from '../hooks/use-resend-otp';
import { getApiError } from '@/shared/api/error-handler';

export function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get('email') ?? '';

  const [countdown, setCountdown] = useState(0);

  const verifyMutation = useVerifyEmail();
  const resendMutation = useResendOtp();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors }
  } = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email: initialEmail,
      confirmEmailOTP: ''
    }
  });

  const email = useWatch({
    control,
    name: 'email'
  });

  useEffect(() => {
    if (initialEmail) {
      setValue('email', initialEmail);
    }
  }, [initialEmail, setValue]);

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const onSubmit = (data: VerifyEmailFormValues) => {
    verifyMutation.mutate(data);
  };

  const handleResendOtp = () => {
    if (!email || countdown > 0 || resendMutation.isPending) return;

    resendMutation.mutate(
      { email },
      {
        onSuccess: () => {
          setCountdown(60);
        }
      }
    );
  };

  const verifyError = verifyMutation.error
    ? getApiError(verifyMutation.error)
    : null;

  const resendError = resendMutation.error
    ? getApiError(resendMutation.error)
    : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>

        <input
          id="email"
          type="email"
          {...register('email')}
          className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
        />

        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="confirmEmailOTP" className="text-sm font-medium">
          Verification code
        </label>

        <input
          id="confirmEmailOTP"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Enter verification code"
          {...register('confirmEmailOTP')}
          className="w-full rounded-lg border border-border bg-background px-4 py-3 tracking-widest outline-none focus:ring-2 focus:ring-primary"
        />

        {errors.confirmEmailOTP && (
          <p className="text-sm text-red-500">
            {errors.confirmEmailOTP.message}
          </p>
        )}
      </div>

      {verifyError && <p className="text-sm text-red-500">{verifyError}</p>}

      <button
        type="submit"
        disabled={verifyMutation.isPending}
        className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground transition-opacity disabled:opacity-50"
      >
        {verifyMutation.isPending ? 'Verifying...' : 'Verify email'}
      </button>

      <div className="space-y-2 text-center">
        <button
          type="button"
          onClick={handleResendOtp}
          disabled={countdown > 0 || resendMutation.isPending}
          className="text-sm font-medium text-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {resendMutation.isPending
            ? 'Sending...'
            : countdown > 0
              ? `Resend code in ${countdown}s`
              : 'Resend verification code'}
        </button>

        {resendMutation.isSuccess && (
          <p className="text-sm text-green-600">
            Verification code sent successfully.
          </p>
        )}

        {resendError && <p className="text-sm text-red-500">{resendError}</p>}
      </div>
    </form>
  );
}
