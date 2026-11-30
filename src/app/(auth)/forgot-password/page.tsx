import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="space-y-3 text-center">
        <h1 className="text-3xl font-bold">Forgot password?</h1>

        <p className="text-muted-foreground">
          Enter your email address and we will send you a code to reset your
          password.
        </p>
      </div>

      <ForgotPasswordForm />
    </div>
  );
}
