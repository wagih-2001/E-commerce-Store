'use client';

import { ThemeProvider } from './theme-provider';
import { QueryProvider } from './query-provider';
import { AuthBootstrap } from '@/features/auth/components/auth-bootstrap';
import { GoogleProvider } from './google-provider';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <AuthBootstrap />
        <GoogleProvider>{children}</GoogleProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
