import Link from 'next/link';
import { LoginForm } from '@/features/auth/components/login-form';

interface LoginPageProps {
  searchParams: Promise<{
    verified?: string;
    passwordReset?: string;
  }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const successMessage =
    params.verified === 'true'
      ? 'Your email has been verified. You can sign in now.'
      : params.passwordReset === 'true'
        ? 'Your password has been reset. Please sign in.'
        : null;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10 sm:px-6">
      <section className="w-full max-w-[440px]">
        <Link
          href="/"
          aria-label="Store home"
          className="mx-auto inline-flex items-center justify-center text-2xl font-bold tracking-tight text-foreground"
        >
          <span className="mr-1 inline-block -skew-x-12 text-3xl">◢</span>Store
        </Link>

        <div className="mb-7 mt-8 text-center">
          <p className="text-sm font-medium text-muted-foreground">
            Your account
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Welcome back
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Sign in to continue to your account.
          </p>
        </div>

        {successMessage && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-700 dark:text-green-400"
          >
            {successMessage}
          </div>
        )}

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <LoginForm />
        </div>

        <p className="mt-7 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link
            href="/register"
            className="font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Create account
          </Link>
        </p>
      </section>
    </main>
  );
}
