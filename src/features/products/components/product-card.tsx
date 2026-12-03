import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

import type { Product } from '../types/product.types';
import { useAddToCart } from '@/features/cart/hooks/use-add-to-cart';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { reviewService } from '@/features/reviews/services/review.service';
import { getApiError } from '@/shared/api/error-handler';
import { queryKeys } from '@/shared/api/query-keys';

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  }).format(price);
}

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const addToCart = useAddToCart();
  const { data: rating, isPending: isRatingPending, isError: isRatingError } = useQuery({
    queryKey: queryKeys.reviews.summary(product._id),
    queryFn: () => reviewService.getSummary(product._id),
    enabled: Boolean(product._id)
  });
  const [cartMessage, setCartMessage] = useState('');
  const image = product.images?.[0]?.secure_url;
  const discount = product.discount ?? 0;
  const discountedPrice = product.price * (1 - discount / 100);
  const isOutOfStock = product.stock <= 0;

  return (
    <article className="group relative flex min-w-0 flex-col rounded-xl bg-neutral-50 p-3 transition-shadow hover:shadow-md">
      <Link href={`/products/${product._id}`} aria-label={`Open ${product.name}`} className="absolute inset-0 z-10 rounded-xl" />
      {/* Product Image */}
      <div className="pointer-events-none relative aspect-268/280 w-full overflow-hidden rounded-xl">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 268px"
            className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
            No image available
          </div>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
            -{discount}%
          </span>
        )}

        <Link
          href={`/products/${product._id}#reviews`}
          aria-label={`See reviews for ${product.name}`}
          className="absolute right-3 top-3 z-20 inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3 text-xs font-medium text-neutral-800 shadow-sm transition hover:bg-neutral-100"
        >
          <Star
            size={15}
            className={rating?.totalReviews ? 'fill-amber-400 text-amber-400' : 'text-neutral-400'}
          />
          <span>
            {isRatingPending
              ? '…'
              : isRatingError
                ? '—'
                : rating?.totalReviews
                  ? rating.averageRating.toFixed(1)
                  : '—'}
          </span>
        </Link>
      </div>

      {/* Product Information */}
      <div className="pointer-events-none relative z-20 flex flex-1 flex-col items-center gap-3 pt-4 text-center">
        <p className="w-full truncate text-xs text-neutral-500">{product.brand?.name ?? ''}</p>

        <span className="line-clamp-2 min-h-11 text-sm font-medium text-neutral-900">
          {product.name}
        </span>

        {/* Price */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="font-semibold text-neutral-950">
            {formatPrice(discountedPrice)}
          </span>

          {discount > 0 && (
            <span className="text-xs text-neutral-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          disabled={isOutOfStock || addToCart.isPending}
          className="pointer-events-auto relative z-20 inline-flex h-10 w-full max-w-[180px] items-center justify-center gap-2 rounded-lg bg-primary px-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-neutral-300 sm:px-5"
          onClick={() => {
            if (!isAuthenticated) {
              router.push(`/login?returnTo=${encodeURIComponent(`/products/${product._id}`)}`);
              return;
            }
            setCartMessage('');
            addToCart.mutate(
              { productId: product._id, quantity: 1 },
              {
                onSuccess: () => setCartMessage('Added to cart.'),
                onError: error => setCartMessage(getApiError(error))
              }
            );
          }}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag size={15} />

          {isOutOfStock
            ? 'Out of Stock'
            : addToCart.isPending
              ? 'Adding…'
              : 'Add to Cart'}
        </button>
        {cartMessage && (
          <p role="status" className={`pointer-events-none relative z-20 text-xs ${addToCart.isError ? 'text-red-600' : 'text-green-700'}`}>
            {cartMessage}
          </p>
        )}
      </div>
    </article>
  );
}
