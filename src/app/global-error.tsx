'use client';

export default function GlobalError({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h2 className="text-2xl font-semibold">Application error</h2>

        <p>An unexpected application error occurred.</p>

        <button
          type="button"
          onClick={reset}
          className="rounded-lg border px-5 py-2"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
