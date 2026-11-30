import { Suspense } from 'react';
import { ResetPasswordForm } from '@/features/auth/components/reset-password-form';

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse text-center">Loading reset form...</div>
      }
    >
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="space-y-3 text-center">
          <h1 className="text-3xl font-bold">Reset your password</h1>

          <p className="text-muted-foreground">
            Enter the verification code and choose a new password.
          </p>
        </div>

        <ResetPasswordForm />
      </div>
    </Suspense>
  );
}
