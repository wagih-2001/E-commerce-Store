import { AuthGuard } from '@/features/auth/components/auth-guard';

export default function AccountLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard>{children}</AuthGuard>;
}
