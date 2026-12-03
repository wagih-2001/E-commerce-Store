'use client';

import { useCategories } from '@/features/categories/hooks/use-categories';

interface CategoryFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  const { data: categories = [], isLoading, isError } = useCategories();

  return (
    <div className="space-y-2">
      <label
        htmlFor="category-filter"
        className="text-sm font-medium text-gray-700"
      >
        Category
      </label>

      <select
        id="category-filter"
        value={value}
        onChange={event => onChange(event.target.value)}
        disabled={isLoading || isError}
        className="w-full cursor-pointer rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-neutral-500 disabled:cursor-not-allowed disabled:bg-gray-100"
      >
        <option value="">
          {isLoading
            ? 'Loading categories...'
            : isError
              ? 'Could not load categories'
              : 'All categories'}
        </option>

        {categories.map(category => (
          <option key={category._id} value={category._id}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
}
