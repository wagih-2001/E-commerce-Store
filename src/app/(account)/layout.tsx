import { AuthGuard } from '@/features/auth/components/auth-guard';
import { SiteHeader } from '@/shared/components/layout/site-header';
import { SiteFooter } from '@/shared/components/layout/site-footer';

export default function AccountLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <AuthGuard>{children}</AuthGuard>
      <SiteFooter />
    </>
  );
}
