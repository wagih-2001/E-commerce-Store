'use client';

import { useSearchParams } from 'next/navigation';

export function AuthSuccessMessage() {
  const searchParams = useSearchParams();

  const verified = searchParams.get('verified');
  const passwordReset = searchParams.get('passwordReset');

  let message: string | null = null;

  if (verified === 'true') {
    message = 'Your email has been verified successfully. You can sign in now.';
  } else if (passwordReset === 'true') {
    message = 'Your password has been reset successfully. Please sign in.';
  }

  if (!message) return null;

  return (
    <div
      role="status"
      className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-700 dark:text-green-400"
    >
      {message}
    </div>
  );
}
