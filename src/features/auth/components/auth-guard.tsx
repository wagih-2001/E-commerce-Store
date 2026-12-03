'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { useAuthStore } from '@/features/auth/store/auth.store';

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  const isInitialized = useAuthStore(state => state.isInitialized);

  const bootstrapError = useAuthStore(state => state.bootstrapError);

  useEffect(() => {
    if (isInitialized && !bootstrapError && !isAuthenticated) {
      router.replace(`/login?returnTo=${encodeURIComponent(pathname)}`);
    }
  }, [isInitialized, bootstrapError, isAuthenticated, pathname, router]);

  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading your session...</p>
      </div>
    );
  }

  if (bootstrapError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h2 className="text-xl font-semibold">
          Unable to restore your session
        </h2>

        <p className="text-muted-foreground">
          Please check your connection and try again.
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg bg-primary px-5 py-2 text-primary-foreground"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
