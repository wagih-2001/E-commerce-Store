'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/use-cart';
import { useCartActions } from '../hooks/use-cart-actions';
import { useCoupon } from '@/features/coupons/hooks/use-coupon';
import { getApiError } from '@/shared/api/error-handler';
import { useState } from 'react';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  }).format(price);

export function CartPageContent() {
  const { data: cart, isPending, isError, error, refetch } = useCart();
  const { updateQuantity, removeItem, clearCart } = useCartActions();
  const { apply: applyCoupon, remove: removeCoupon } = useCoupon();
  const [couponCode, setCouponCode] = useState('');
  const items = cart?.items ?? [];
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const hasActionError =
    updateQuantity.isError || removeItem.isError || clearCart.isError;
  const cartSubtotal = cart?.totalPrice ?? 0;
  const cartTotal = cart?.finalTotal ?? cartSubtotal;

  return (
    <main className="mx-auto min-h-[70vh] w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-950"
      >
        <ArrowLeft size={16} /> Continue shopping
      </Link>

      <div className="mb-8 mt-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-neutral-500">Your selection</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            Shopping cart
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() =>
              clearCart.mutate(items.map(item => item.product._id))
            }
            disabled={clearCart.isPending}
            className="text-sm text-neutral-500 underline underline-offset-4 hover:text-red-600 disabled:opacity-50"
          >
            {clearCart.isPending ? 'Clearing…' : 'Clear cart'}
          </button>
        )}
      </div>

      {isPending ? (
        <div
          className="grid gap-4 lg:grid-cols-[1fr_340px]"
          aria-label="Loading cart"
        >
          <div className="h-56 animate-pulse rounded-2xl bg-neutral-100" />
          <div className="h-56 animate-pulse rounded-2xl bg-neutral-100" />
        </div>
      ) : isError ? (
        <section className="rounded-2xl border border-neutral-200 px-6 py-16 text-center">
          <h2 className="text-lg font-semibold">We couldn’t load your cart</h2>
          <p className="mt-2 text-sm text-neutral-500">
            {error instanceof Error ? error.message : 'Please try again.'}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-5 rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white"
          >
            Try again
          </button>
        </section>
      ) : items.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-neutral-100">
            <ShoppingCart size={23} className="text-neutral-500" />
          </span>
          <h2 className="mt-5 text-xl font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-sm text-neutral-500">
            Find something you love and add it here.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex h-11 items-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Explore products
          </Link>
        </section>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <section className="overflow-hidden rounded-2xl border border-neutral-200">
            <div className="hidden grid-cols-[minmax(0,1fr)_130px_100px] gap-4 border-b border-neutral-200 bg-neutral-50 px-6 py-3 text-xs font-medium uppercase tracking-wide text-neutral-500 sm:grid">
              <span>Product</span>
              <span>Quantity</span>
              <span className="text-right">Total</span>
            </div>
            <ul className="divide-y divide-neutral-200">
              {items.map(item => {
                const product = item.product;
                const image = product?.images?.[0]?.secure_url;
                const unitPrice = item.pricePerUnit ?? product?.price ?? 0;
                const busy = updateQuantity.isPending || removeItem.isPending;

                return (
                  <li
                    key={product._id}
                    className="grid gap-4 px-4 py-5 sm:grid-cols-[minmax(0,1fr)_130px_100px] sm:items-center sm:gap-4 sm:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:size-24">
                        {image ? (
                          <Image
                            src={image}
                            alt={product.name}
                            fill
                            sizes="96px"
                            className="object-contain p-2"
                          />
                        ) : (
                          <div className="grid h-full place-items-center text-xs text-neutral-400">
                            No image
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-neutral-500">
                          {product?.brand?.name ?? ''}
                        </p>
                        <Link
                          href={`/products/${product?._id}`}
                          className="mt-1 line-clamp-2 text-sm font-medium hover:underline"
                        >
                          {product?.name ?? 'Product unavailable'}
                        </Link>
                        <p className="mt-2 text-sm text-neutral-600">
                          {formatPrice(unitPrice)}{' '}
                          <span className="text-xs text-neutral-400">each</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem.mutate(product._id)}
                          disabled={busy}
                          className="mt-2 inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-red-600 disabled:opacity-50 sm:hidden"
                        >
                          <Trash2 size={13} /> Remove
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-start">
                      <span className="text-xs text-neutral-500 sm:hidden">
                        Quantity
                      </span>
                      <div className="inline-flex h-9 items-center rounded-lg border border-neutral-200">
                        <button
                          type="button"
                          aria-label={`Decrease ${product?.name ?? 'item'} quantity`}
                          disabled={item.quantity <= 1 || busy}
                          onClick={() =>
                            updateQuantity.mutate({
                              productId: product._id,
                              quantity: item.quantity - 1
                            })
                          }
                          className="grid size-9 place-items-center text-neutral-600 disabled:opacity-30"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="min-w-8 text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${product?.name ?? 'item'} quantity`}
                          disabled={
                            busy ||
                            (product ? item.quantity >= product.stock : false)
                          }
                          onClick={() =>
                            updateQuantity.mutate({
                              productId: product._id,
                              quantity: item.quantity + 1
                            })
                          }
                          className="grid size-9 place-items-center text-neutral-600 disabled:opacity-30"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem.mutate(product._id)}
                        disabled={busy}
                        aria-label={`Remove ${product?.name ?? 'item'} from cart`}
                        className="hidden text-neutral-400 hover:text-red-600 disabled:opacity-50 sm:block"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-sm font-semibold sm:justify-end">
                      <span className="text-xs font-normal text-neutral-500 sm:hidden">
                        Item total
                      </span>
                      {formatPrice(unitPrice * item.quantity)}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <aside className="rounded-2xl border border-neutral-200 p-6">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <div className="mt-5 flex justify-between text-sm text-neutral-600">
              <span>Items ({itemCount})</span>
              <span>{formatPrice(cartSubtotal)}</span>
            </div>
            <form
              onSubmit={event => {
                event.preventDefault();
                if (couponCode.trim()) applyCoupon.mutate(couponCode.trim());
              }}
              className="mt-5 border-t border-neutral-200 pt-5"
            >
              <label htmlFor="coupon-code" className="text-sm font-medium">
                Discount code
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="coupon-code"
                  value={couponCode}
                  onChange={event => setCouponCode(event.target.value)}
                  placeholder="Enter code"
                  className="h-10 min-w-0 flex-1 rounded-lg border border-neutral-200 px-3 text-sm"
                />
                <button
                  type="submit"
                  disabled={!couponCode.trim() || applyCoupon.isPending}
                  className="rounded-lg border border-neutral-300 px-4 text-sm font-medium disabled:opacity-40"
                >
                  {applyCoupon.isPending ? 'Applying…' : 'Apply'}
                </button>
              </div>
              {cart?.appliedCoupon?.code && (
                <p className="mt-2 text-xs text-green-700">
                  {cart.appliedCoupon.code} applied ·{' '}
                  {cart.appliedCoupon.discountPercentage}% off{' '}
                  <button
                    type="button"
                    onClick={() => removeCoupon.mutate()}
                    disabled={removeCoupon.isPending}
                    className="ml-1 underline"
                  >
                    Remove
                  </button>
                </p>
              )}
              {applyCoupon.isError && (
                <p role="alert" className="mt-2 text-xs text-red-600">
                  {getApiError(applyCoupon.error)}
                </p>
              )}
              {removeCoupon.isError && (
                <p role="alert" className="mt-2 text-xs text-red-600">
                  {getApiError(removeCoupon.error)}
                </p>
              )}
            </form>
            {cartTotal < cartSubtotal && (
              <div className="mt-4 flex justify-between text-sm text-green-700">
                <span>Discount</span>
                <span>−{formatPrice(cartSubtotal - cartTotal)}</span>
              </div>
            )}
            <div className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-base font-semibold">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <p className="mt-3 text-xs leading-5 text-neutral-500">
              Shipping and any applicable taxes are calculated at checkout.
            </p>
            <Link
              href="/checkout"
              className="mt-6 flex h-12 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Proceed to checkout
            </Link>
            <Link
              href="/products"
              className="mt-4 block text-center text-sm text-neutral-500 hover:text-neutral-950"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}

      {hasActionError && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          Your cart could not be updated. Please try again.
        </p>
      )}
    </main>
  );
}
