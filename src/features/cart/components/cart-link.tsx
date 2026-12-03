'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { useCart } from '../hooks/use-cart';

export function CartLink() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const { data } = useCart();
  const count = data?.items?.reduce((total, item) => total + item.quantity, 0) ?? 0;

  return (
    <Link
      href="/cart"
      aria-label={`Shopping cart${count ? `, ${count} items` : ''}`}
      className="relative grid size-10 cursor-pointer place-items-center rounded-xl border border-neutral-200 transition hover:bg-neutral-100"
    >
      <ShoppingCart size={18} />
      {isAuthenticated && count > 0 && (
        <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-neutral-950 px-1 text-[10px] font-semibold leading-5 text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
