'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Camera, Gamepad2, Headphones, Laptop, Smartphone, Watch } from 'lucide-react';
import { useProducts } from '@/features/products/hooks/use-products';
import type { Product } from '@/features/products/types/product.types';
import { useCategories } from '@/features/categories/hooks/use-categories';
import { ProductCard } from '@/features/products/components/product-card';
import { reviewService } from '@/features/reviews/services/review.service';
import { queryKeys } from '@/shared/api/query-keys';

const filters = { page: 1, limit: 16, sortBy: 'createdAt' as const, sortOrder: 'desc' as const };
const categoryIcons = [Smartphone, Watch, Camera, Headphones, Laptop, Gamepad2];
type ProductCollection = 'new-arrival' | 'bestseller';

export function HomePageContent() {
  const [activeCollection, setActiveCollection] = useState<ProductCollection>('new-arrival');
  const [categoryScrollState, setCategoryScrollState] = useState({ canGoBack: false, canGoForward: false });
  const categoryScroller = useRef<HTMLDivElement>(null);
  const { data, isPending } = useProducts(filters);
  const { data: categories = [] } = useCategories();
  const { data: latestReviews = [], isPending: isReviewsPending, isError: isReviewsError } = useQuery({
    queryKey: queryKeys.reviews.latest(),
    queryFn: () => reviewService.getLatest(100)
  });
  const products = data?.products ?? [];
  const heroProduct = products[0];
  const promoProducts = products.slice(1, 5);
  const discountedProducts = products.filter(product => (product.discount ?? 0) > 0).slice(0, 4);
  const bestSellerProducts = useMemo(() => {
    const reviewCounts = new Map<string, { product: Product; count: number; ratingTotal: number; lastReviewAt: number }>();

    for (const review of latestReviews) {
      if (!review.product || typeof review.product === 'string') continue;

      const productId = review.product._id;
      const current = reviewCounts.get(productId);
      const reviewTime = new Date(review.createdAt).getTime();

      if (current) {
        current.count += 1;
        current.ratingTotal += review.rating;
        current.lastReviewAt = Math.max(current.lastReviewAt, reviewTime);
      } else {
        reviewCounts.set(productId, {
          product: review.product,
          count: 1,
          ratingTotal: review.rating,
          lastReviewAt: reviewTime
        });
      }
    }

    return [...reviewCounts.values()]
      .sort((a, b) => b.count - a.count || b.ratingTotal / b.count - a.ratingTotal / a.count || b.lastReviewAt - a.lastReviewAt)
      .map(item => item.product);
  }, [latestReviews]);
  const featuredProducts = bestSellerProducts.slice(0, 3);
  const collectionProducts = activeCollection === 'new-arrival' ? products.slice(0, 8) : bestSellerProducts.slice(0, 8);
  const isCollectionPending = activeCollection === 'new-arrival' ? isPending : isReviewsPending;

  useEffect(() => {
    const scroller = categoryScroller.current;
    if (!scroller) return;

    const updateScrollState = () => {
      setCategoryScrollState({
        canGoBack: scroller.scrollLeft > 1,
        canGoForward: scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1
      });
    };

    updateScrollState();
    scroller.addEventListener('scroll', updateScrollState, { passive: true });
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(scroller);

    return () => {
      scroller.removeEventListener('scroll', updateScrollState);
      observer.disconnect();
    };
  }, [categories.length]);

  return (
    <main>
      {/* Hero */}
      <section className="overflow-hidden bg-[#211d23] text-white">
        <div className="mx-auto grid min-h-[430px] max-w-[1240px] items-center gap-6 px-5 py-10 sm:px-8 md:grid-cols-[1fr_0.9fr] md:py-12">
          <div className="relative z-10 text-center md:text-left">
            <p className="text-sm text-neutral-400">Pro. Beyond.</p>
            <h1 className="mt-3 text-5xl font-light tracking-tight sm:text-6xl lg:text-7xl">
              {heroProduct?.name ?? 'Products'}
            </h1>
            {heroProduct?.description && <p className="mx-auto mt-4 line-clamp-3 max-w-md text-sm leading-6 text-neutral-300 md:mx-0">{heroProduct.description}</p>}
            <Link href={heroProduct ? `/products/${heroProduct._id}` : '/products'} className="mt-7 inline-flex h-11 items-center gap-2 rounded-md border border-white/70 px-6 text-sm transition hover:bg-white hover:text-black">
              Shop now <ArrowRight size={16} />
            </Link>
          </div>
          <div className="relative mx-auto aspect-[1.1/1] w-full max-w-[500px]">
            {heroProduct?.images?.[0]?.secure_url ? (
              <Image src={heroProduct.images[0].secure_url} alt={heroProduct.name} fill priority sizes="(max-width: 768px) 90vw, 45vw" className="object-contain drop-shadow-2xl" />
            ) : (
              <div className="grid h-full place-items-center text-white/30"><Smartphone size={180} strokeWidth={0.6} /></div>
            )}
          </div>
        </div>
      </section>

      {/* Editorial product promotions */}
      <section className="mx-auto grid gap-3 px-3 py-3 md:min-h-[500px] md:grid-cols-[1fr_1fr_2fr] md:grid-rows-[1fr_0.85fr] md:gap-0 md:px-0 md:py-0">
        {promoProducts.map((product, index) => {
          const isMacbookPanel = index === 3;
          const panelClass = index === 0
            ? 'bg-neutral-50 md:col-span-2'
            : index === 1
              ? 'bg-neutral-100'
              : index === 2
                ? 'bg-neutral-800 text-white'
                : 'bg-neutral-200 md:row-span-2';

          return (
            <Link
              key={product._id}
              href={`/products/${product._id}`}
              className={`group relative flex min-h-56 items-center overflow-hidden ${panelClass} ${isMacbookPanel ? 'md:flex-col md:justify-center' : ''}`}
            >
              <div className={`relative min-h-48 shrink-0 ${isMacbookPanel ? 'w-1/2 md:order-2 md:mt-4 md:h-[68%] md:w-full' : index === 0 ? 'w-1/2 md:w-[46%]' : 'w-1/2'}`}>
                {product.images?.[0]?.secure_url && (
                  <Image src={product.images[0].secure_url} alt={product.name} fill sizes="(max-width: 768px) 50vw, 30vw" className="object-contain p-4 transition-transform duration-300 group-hover:scale-105 md:p-6" />
                )}
              </div>
              <div className={`relative z-10 flex flex-1 flex-col justify-center p-4 sm:p-7 ${isMacbookPanel ? 'md:order-1 md:w-full md:items-start md:px-10 md:pb-0' : ''}`}>
                <p className="text-xs text-neutral-500">{index === 0 ? 'Just arrived' : product.category?.name ?? product.brand?.name ?? 'Product'}</p>
                <h2 className="mt-2 line-clamp-2 text-xl font-semibold tracking-tight sm:text-2xl">{product.name}</h2>
                {product.description && <p className="mt-2 line-clamp-2 text-xs leading-5 text-neutral-500 sm:text-sm">{product.description}</p>}
                <span className="mt-4 inline-flex h-9 w-fit items-center rounded-md border border-current px-4 text-xs font-medium">Shop now</span>
              </div>
            </Link>
          );
        })}
        {isPending && promoProducts.length === 0 && <div className="col-span-full h-64 animate-pulse bg-neutral-100" />}
      </section>

      {/* Categories */}
      <section className="bg-neutral-50">
        <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:py-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Browse by category</h2>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Show previous categories" disabled={!categoryScrollState.canGoBack} onClick={() => categoryScroller.current?.scrollBy({ left: -categoryScroller.current.clientWidth * 0.85, behavior: 'smooth' })} className="grid size-9 place-items-center rounded-full text-neutral-600 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"><ArrowLeft size={18} /></button>
              <button type="button" aria-label="Show more categories" disabled={!categoryScrollState.canGoForward} onClick={() => categoryScroller.current?.scrollBy({ left: categoryScroller.current.clientWidth * 0.85, behavior: 'smooth' })} className="grid size-9 place-items-center rounded-full text-neutral-600 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"><ArrowRight size={18} /></button>
            </div>
          </div>
          <div ref={categoryScroller} className="overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex gap-3">
            {categories.map((category, index) => {
              const Icon = categoryIcons[index % categoryIcons.length];
              return (
                <Link key={category._id} href={`/products?category=${encodeURIComponent(category._id)}`} className="group flex min-h-28 min-w-[calc((100%-12px)/2)] flex-col items-center justify-center gap-3 rounded-xl bg-neutral-100 px-3 py-5 text-center transition hover:bg-neutral-200 sm:min-w-[calc((100%-24px)/3)] md:min-w-[calc((100%-60px)/6)]">
                  {category.logo?.secure_url ? (
                    <span className="relative size-12">
                      <Image src={category.logo.secure_url} alt="" fill sizes="48px" className="object-contain" />
                    </span>
                  ) : (
                    <Icon size={25} strokeWidth={1.5} className="text-neutral-700" />
                  )}
                  <span className="text-xs font-medium sm:text-sm">{category.name}</span>
                </Link>
              );
            })}
            </div>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section>
        <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div role="tablist" aria-label="Product collections" className="flex flex-wrap items-center gap-5 text-sm">
              <button type="button" role="tab" aria-selected={activeCollection === 'new-arrival'} onClick={() => setActiveCollection('new-arrival')} className={`border-b-2 pb-2 ${activeCollection === 'new-arrival' ? 'border-neutral-950 font-semibold' : 'border-transparent text-neutral-500'}`}>New Arrival</button>
              <button type="button" role="tab" aria-selected={activeCollection === 'bestseller'} onClick={() => setActiveCollection('bestseller')} className={`border-b-2 pb-2 ${activeCollection === 'bestseller' ? 'border-neutral-950 font-semibold' : 'border-transparent text-neutral-500'}`}>Bestseller</button>
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium">View all <ArrowRight size={16} /></Link>
          </div>
          {isCollectionPending ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{[1, 2, 3, 4].map(item => <div key={item} className="h-72 animate-pulse rounded-xl bg-neutral-100" />)}</div>
          ) : collectionProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{collectionProducts.map(product => <ProductCard key={product._id} product={product} />)}</div>
          ) : (
            <p className="rounded-xl bg-neutral-50 p-10 text-center text-sm text-neutral-500">
              {activeCollection === 'bestseller'
                ? isReviewsError ? 'Could not load recently reviewed products.' : 'Products with reviews will appear here.'
                : 'Products will appear here as soon as they are available.'}
            </p>
          )}
        </div>
      </section>

      {/* Featured product stories */}
      {featuredProducts.length > 0 && <section className="bg-neutral-100 md:grid md:grid-cols-4">
        <div className="hidden min-h-64 flex-col items-start justify-center p-7 sm:p-10 md:flex">
          <h2 className="text-2xl font-light tracking-tight sm:text-3xl">Popular <span className="font-semibold">Products</span></h2>
          {featuredProducts[0]?.description && <p className="mt-3 line-clamp-3 max-w-xs text-sm leading-6 text-neutral-500">{featuredProducts[0].description}</p>}
          <Link href="/products" className="mt-5 inline-flex h-10 items-center gap-2 rounded-md border border-neutral-500 px-4 text-xs font-medium">Shop now <ArrowRight size={14} /></Link>
        </div>
        <div className="flex snap-x snap-mandatory overflow-x-auto md:contents">
          {featuredProducts.map((product, index) => (
            <Link key={product._id} href={`/products/${product._id}`} className={`group relative flex min-h-[390px] min-w-full snap-center flex-col items-center justify-between overflow-hidden p-5 text-center md:min-h-64 md:min-w-0 ${index === 2 ? 'bg-neutral-800 text-white' : 'bg-neutral-100'}`}>
              <div className="relative min-h-56 w-full flex-1 md:min-h-40">
                {product.images?.[0]?.secure_url && <Image src={product.images[0].secure_url} alt={product.name} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-contain p-3 transition-transform duration-300 group-hover:scale-105" />}
              </div>
              <div className="relative z-10 mt-4">
                <h3 className="line-clamp-1 text-lg font-semibold">{product.name}</h3>
                {product.description && <p className="mt-2 line-clamp-2 text-xs leading-5 text-neutral-500">{product.description}</p>}
                <span className="mt-4 inline-flex rounded-md border border-current px-4 py-2 text-xs">Shop now</span>
              </div>
            </Link>
          ))}
        </div>
        {isPending && featuredProducts.length === 0 && <div className="col-span-full h-64 animate-pulse bg-neutral-100" />}
      </section>}

      {/* Special offers */}
      {discountedProducts.length > 0 && <section>
        <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div><p className="text-xs uppercase tracking-[0.18em] text-neutral-500">Limited time</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Discounts up to -50%</h2></div>
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{discountedProducts.map(product => <ProductCard key={product._id} product={product} />)}</div>
        </div>
      </section>}

      {/* Seasonal campaign */}
      {discountedProducts[0] && <section className="relative isolate overflow-hidden bg-[#171717] px-5 py-14 text-center text-white sm:py-20">
        {discountedProducts[0].images?.[0]?.secure_url && <Image src={discountedProducts[0].images[0].secure_url} alt="" fill sizes="100vw" className="absolute inset-0 -z-10 object-cover opacity-15" />}
        <p className="text-sm text-neutral-400">{discountedProducts[0].discount}% off</p>
        <h2 className="mt-3 line-clamp-2 text-4xl font-light tracking-tight sm:text-6xl">{discountedProducts[0].name}</h2>
        {discountedProducts[0].description && <p className="mx-auto mt-3 line-clamp-2 max-w-md text-sm text-neutral-300">{discountedProducts[0].description}</p>}
        <Link href={`/products/${discountedProducts[0]._id}`} className="mt-7 inline-flex h-11 items-center rounded-md border border-white/70 px-6 text-sm transition hover:bg-white hover:text-black">Shop now</Link>
      </section>}
    </main>
  );
}
