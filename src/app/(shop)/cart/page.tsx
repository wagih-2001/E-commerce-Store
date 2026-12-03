import { AuthGuard } from '@/features/auth/components/auth-guard';
import { CartPageContent } from '@/features/cart/components/cart-page-content';

export default function CartPage() {
  return (
    <AuthGuard>
      <CartPageContent />
    </AuthGuard>
  );
}
