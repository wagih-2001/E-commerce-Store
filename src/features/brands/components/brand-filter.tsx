'use client';

import { useBrands } from '@/features/brands/hooks/use-brands';

interface BrandFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export function BrandFilter({ value, onChange }: BrandFilterProps) {
  const { data: brands = [], isLoading, isError } = useBrands();

  return (
    <div className="space-y-2">
      <label
        htmlFor="brand-filter"
        className="text-sm font-medium text-gray-700"
      >
        Brand
      </label>

      <select
        id="brand-filter"
        value={value}
        onChange={event => onChange(event.target.value)}
        disabled={isLoading || isError}
        className="w-full cursor-pointer rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-neutral-500 disabled:cursor-not-allowed disabled:bg-gray-100"
      >
        <option value="">
          {isLoading
            ? 'Loading brands...'
            : isError
              ? 'Could not load brands'
              : 'All brands'}
        </option>

        {brands.map(brand => (
          <option key={brand._id} value={brand._id}>
            {brand.name}
          </option>
        ))}
      </select>
    </div>
  );
}
