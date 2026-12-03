'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useProducts } from '../hooks/use-products';
import { ProductCard } from './product-card';
import { ProductsLoading } from './products-loading';

import type {
  ProductFilters,
  ProductSortBy,
  SortOrder
} from '../types/product.types';
import { CategoryFilter } from '@/features/categories/components/category-filter';
import { BrandFilter } from '@/features/brands/components/brand-filter';

const initialFilters: ProductFilters = {
  page: 1,
  limit: 12,
  sortBy: 'createdAt',
  sortOrder: 'desc'
};

export function ProductsPageContent({
  initialSearch = '',
  initialCategory = ''
}: {
  initialSearch?: string;
  initialCategory?: string;
}) {
  const [filters, setFilters] = useState<ProductFilters>(() => ({
    ...initialFilters,
    search: initialSearch || undefined,
    category: initialCategory || undefined
  }));

  const [searchInput, setSearchInput] = useState(initialSearch);
  const [showFilters, setShowFilters] = useState(false);

  const { data, isPending, isError, error } = useProducts(filters);

  function updateFilter<K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K]
  ) {
    setFilters(current => ({
      ...current,
      [key]: value,
      page: 1
    }));
  }

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateFilter('search', searchInput.trim() || undefined);
  }

  function clearFilters() {
    setSearchInput('');
    setFilters(initialFilters);
    window.history.replaceState(null, '', '/products');
  }

  const totalPages = data?.pagination.totalPages ?? 0;

  const hasActiveFilters =
    Boolean(filters.category) ||
    Boolean(filters.brand) ||
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined ||
    filters.inStock !== undefined;

  const isInvalidPriceRange =
    filters.minPrice !== undefined &&
    filters.maxPrice !== undefined &&
    filters.minPrice > filters.maxPrice;

  return (
    <main className="mx-auto w-full max-w-[1120px] px-4 py-10 sm:px-6 lg:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 md:flex-1">
          <p className="mb-2 text-sm text-neutral-500">Home / Catalog</p>

          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            Products
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Explore our latest products and find what you need.
          </p>
        </div>

        {/* Search */}
        <form onSubmit={submitSearch} className="flex h-12 w-full min-w-0 max-w-md shrink md:flex-[0_1_28rem]">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-l-lg border border-r-0 border-neutral-200 bg-background px-4">
            <Search size={18} className="shrink-0 text-neutral-400" />

            <input
              value={searchInput}
              onChange={event => setSearchInput(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full min-w-0 cursor-pointer bg-transparent text-sm text-foreground outline-none placeholder:text-neutral-500"
            />
          </div>

          <button
            type="submit"
            className="shrink-0 whitespace-nowrap rounded-r-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:px-5"
          >
            Search
          </button>
        </form>
      </div>

      {/* Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-neutral-200 py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowFilters(value => !value)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-200 px-4 text-sm font-medium"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>

          <span className="text-sm text-neutral-500">
            {data?.pagination.total ?? 0} products
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-sm text-neutral-500"
            >
              <X size={14} />
              Clear
            </button>
          )}
        </div>

        {/* Sorting */}
        <label className="flex items-center gap-2 text-sm text-neutral-600">
          Sort by
          <select
            value={`${filters.sortBy}:${filters.sortOrder}`}
            onChange={event => {
              const [sortBy, sortOrder] = event.target.value.split(':') as [
                ProductSortBy,
                SortOrder
              ];

              setFilters(current => ({
                ...current,
                sortBy,
                sortOrder,
                page: 1
              }));
            }}
            className="h-10 cursor-pointer rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          >
            <option value="createdAt:desc">Newest</option>
            <option value="price:asc">Price: Low to High</option>
            <option value="price:desc">Price: High to Low</option>
            <option value="name:asc">Name: A to Z</option>
            <option value="name:desc">Name: Z to A</option>
          </select>
        </label>
      </div>

      {/* Content */}
      <div className={`grid min-w-0 gap-8 ${showFilters ? 'lg:grid-cols-[240px_minmax(0,1fr)]' : ''}`}>
        {/* Filters Sidebar */}
        {showFilters && (
          <aside className="h-fit space-y-6 rounded-xl border border-neutral-200 p-5">
            {/* Price Range */}
            <div>
              <h2 className="mb-3 text-sm font-semibold">Price Range</h2>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={filters.minPrice ?? ''}
                  onChange={event =>
                    updateFilter(
                      'minPrice',
                      event.target.value === ''
                        ? undefined
                        : Number(event.target.value)
                    )
                  }
                  className="h-10 w-full rounded-lg border border-neutral-200 px-3 text-sm"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={filters.maxPrice ?? ''}
                  onChange={event =>
                    updateFilter(
                      'maxPrice',
                      event.target.value === ''
                        ? undefined
                        : Number(event.target.value)
                    )
                  }
                  className="h-10 w-full rounded-lg border border-neutral-200 px-3 text-sm"
                />
              </div>

              {isInvalidPriceRange && (
                <p className="mt-2 text-xs text-red-600">
                  Minimum price must not exceed maximum price.
                </p>
              )}
            </div>

            {/* Category Filter */}
            <CategoryFilter
              value={filters.category ?? ''}
              onChange={value => updateFilter('category', value || undefined)}
            />

            {/* Brand Filter */}
            <BrandFilter
              value={filters.brand ?? ''}
              onChange={value => updateFilter('brand', value || undefined)}
            />

            {/* Stock Filter */}
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.inStock === true}
                onChange={event =>
                  updateFilter(
                    'inStock',
                    event.target.checked ? true : undefined
                  )
                }
                className="size-4 accent-neutral-950"
              />
              In stock only
            </label>

            {/* Clear Filters */}
            <button
              type="button"
              onClick={clearFilters}
              className="w-full rounded-lg border border-neutral-200 py-2.5 text-sm font-medium transition hover:bg-neutral-50"
            >
              Clear all filters
            </button>
          </aside>
        )}

        {/* Products */}
        <section className="min-w-0">
          {isInvalidPriceRange ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
              Minimum price must not exceed maximum price.
            </div>
          ) : isPending ? (
            <ProductsLoading />
          ) : isError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
              {error instanceof Error
                ? error.message
                : 'Unable to load products.'}
            </div>
          ) : data?.products.length ? (
            <>
              <div className={`grid grid-cols-2 gap-x-4 gap-y-10 ${showFilters ? 'md:grid-cols-3' : 'md:grid-cols-3 xl:grid-cols-4'}`}>
                {data.products.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={filters.page <= 1}
                  onClick={() => updateFilter('page', filters.page - 1)}
                  className="h-10 rounded-lg border border-neutral-200 px-4 text-sm disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="px-3 text-sm text-neutral-600">
                  Page {data.pagination.page} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={filters.page >= totalPages}
                  onClick={() => updateFilter('page', filters.page + 1)}
                  className="h-10 rounded-lg border border-neutral-200 px-4 text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-neutral-300 py-20 text-center">
              <h2 className="text-lg font-semibold">No products found</h2>

              <p className="mt-2 text-sm text-neutral-500">
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 text-sm font-semibold underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
