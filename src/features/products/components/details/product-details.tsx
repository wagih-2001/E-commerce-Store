'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';

import { useAddToCart } from '@/features/cart/hooks/use-add-to-cart';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { ProductReviews } from '@/features/reviews/components/product-reviews';
import { useProductById } from '../../hooks/use-product-by-id';
import { getApiError } from '@/shared/api/error-handler';

export function ProductDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const productId = params.id;

  const {
    data: product,
    isPending,
    isError,
    error
  } = useProductById(productId);

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [cartMessage, setCartMessage] = useState('');

  const addToCart = useAddToCart();

  // Loading State
  if (isPending) {
    return (
      <main className="mx-auto max-w-[1120px] px-4 py-20">
        <div className="grid animate-pulse gap-10 md:grid-cols-2">
          <div className="aspect-square rounded-xl bg-neutral-100" />

          <div className="space-y-5">
            <div className="h-8 w-2/3 rounded bg-neutral-100" />
            <div className="h-5 w-1/3 rounded bg-neutral-100" />
            <div className="h-24 rounded bg-neutral-100" />
            <div className="h-12 rounded bg-neutral-100" />
          </div>
        </div>
      </main>
    );
  }

  // Error State
  if (isError || !product) {
    return (
      <main className="mx-auto max-w-[1120px] px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Product not found</h1>

        <p className="mt-3 text-sm text-neutral-500">
          {error instanceof Error
            ? error.message
            : "We couldn't load this product."}
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>
      </main>
    );
  }

  // Product is guaranteed to exist after the guard above.
  const currentProduct = product;

  const images = currentProduct.images ?? [];
  const currentImage = images[selectedImage]?.secure_url;

  const discountedPrice =
    currentProduct.price -
    (currentProduct.price * currentProduct.discount) / 100;

  const isOutOfStock = currentProduct.stock <= 0;
  const isQuantityInvalid = quantity < 1 || quantity > currentProduct.stock;

  function handleAddToCart() {
    if (!isAuthenticated) {
      router.push(`/login?returnTo=${encodeURIComponent(`/products/${productId}`)}`);
      return;
    }
    if (
      currentProduct.stock <= 0 ||
      quantity < 1 ||
      quantity > currentProduct.stock ||
      addToCart.isPending
    ) {
      return;
    }

    setCartMessage('');

    addToCart.mutate(
      {
        productId: currentProduct._id,
        quantity
      },
      {
        onSuccess: () => {
          setCartMessage('Product added to your cart successfully.');
        },
        onError: mutationError => setCartMessage(getApiError(mutationError))
      }
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1120px] px-4 py-10 sm:px-6 lg:py-16">
      {/* Back Navigation */}
      <div className="mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-950"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>
      </div>

      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        {/* Product Images */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-50">
            {currentImage ? (
              <Image
                src={currentImage}
                alt={currentProduct.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-5"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                No image available
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {images.map((image, index) => (
                <button
                  key={image.public_id}
                  type="button"
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-lg border ${
                    selectedImage === index
                      ? 'border-neutral-950'
                      : 'border-neutral-200'
                  }`}
                >
                  <Image
                    src={image.secure_url}
                    alt={`${currentProduct.name} ${index + 1}`}
                    fill
                    sizes="100px"
                    className="object-contain p-2"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="flex flex-col">
          <div className="mb-4 flex flex-wrap gap-2 text-xs text-neutral-500">
            {currentProduct.category?.name && (
              <span>{currentProduct.category.name}</span>
            )}

            {currentProduct.brand?.name && (
              <>
                {currentProduct.category?.name && <span>/</span>}
                <span>{currentProduct.brand.name}</span>
              </>
            )}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            {currentProduct.name}
          </h1>

          {/* Price */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-semibold text-neutral-950">
              {discountedPrice.toFixed(2)}
            </span>

            {currentProduct.discount > 0 && (
              <>
                <span className="text-lg text-neutral-400 line-through">
                  {currentProduct.price.toFixed(2)}
                </span>

                <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                  {currentProduct.discount}% OFF
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="mt-6 border-y border-neutral-200 py-5">
            <h2 className="mb-2 text-sm font-semibold">Description</h2>

            <p className="whitespace-pre-line text-sm leading-7 text-neutral-600">
              {currentProduct.description}
            </p>
          </div>

          {/* Stock */}
          <div className="mt-5">
            <p className="text-sm text-neutral-600">
              Availability:{' '}
              <span
                className={
                  isOutOfStock
                    ? 'font-medium text-red-600'
                    : 'font-medium text-green-700'
                }
              >
                {isOutOfStock
                  ? 'Out of stock'
                  : `${currentProduct.stock} available`}
              </span>
            </p>
          </div>

          {/* Quantity */}
          <div className="mt-7">
            <p className="mb-3 text-sm font-medium">Quantity</p>

            <div className="inline-flex h-12 items-center rounded-lg border border-neutral-200">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity(current => Math.max(1, current - 1))}
                className="px-4 text-neutral-600 disabled:opacity-30"
              >
                <Minus size={16} />
              </button>

              <span className="min-w-10 text-center text-sm font-medium">
                {quantity}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= currentProduct.stock}
                onClick={() =>
                  setQuantity(current =>
                    Math.min(currentProduct.stock, current + 1)
                  )
                }
                className="px-4 text-neutral-600 disabled:opacity-30"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock || addToCart.isPending || isQuantityInvalid}
            className="mt-7 flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingBag size={18} />

            {addToCart.isPending
              ? 'Adding...'
              : isOutOfStock
                ? 'Out of stock'
                : 'Add to cart'}
          </button>

          {cartMessage && (
            <p
              role="status"
              className={`mt-3 text-sm ${
                addToCart.isError ? 'text-red-600' : 'text-green-700'
              }`}
            >
              {cartMessage}
            </p>
          )}
        </div>
      </div>

      {/* Reviews */}
      <ProductReviews productId={currentProduct._id} />
    </main>
  );
}
