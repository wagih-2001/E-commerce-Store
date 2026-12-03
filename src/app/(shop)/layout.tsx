import type { ReactNode } from 'react';
import { SiteHeader } from '@/shared/components/layout/site-header';
import { SiteFooter } from '@/shared/components/layout/site-footer';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
