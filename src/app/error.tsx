'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[App Error Boundary]', error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>

      <p className="max-w-md text-muted-foreground">
        An unexpected error occurred. Please try again.
      </p>

      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-primary px-5 py-2 text-primary-foreground"
      >
        Try again
      </button>
    </main>
  );
}
