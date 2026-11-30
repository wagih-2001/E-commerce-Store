import { Suspense } from 'react';
import { VerifyEmailForm } from '@/features/auth/components/verify-email-form';

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse text-center">
          Loading verification form...
        </div>
      }
    >
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="space-y-3 text-center">
          <h1 className="text-3xl font-bold">Verify your email</h1>

          <p className="text-muted-foreground">
            Enter the verification code sent to your email address.
          </p>
        </div>

        <VerifyEmailForm />
      </div>
    </Suspense>
  );
}
