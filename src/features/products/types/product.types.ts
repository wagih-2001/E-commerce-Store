export interface ProductImage {
  secure_url: string;
  public_id: string;
}

export interface ProductRelation {
  _id: string;
  name: string;
  logo?: ProductImage;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  discount: number;
  images: ProductImage[];
  category: ProductRelation;
  brand: ProductRelation;
  createdAt: string;
  updatedAt: string;
}

export type ProductSortBy = 'price' | 'createdAt' | 'name';
export type SortOrder = 'asc' | 'desc';

export interface ProductFilters {
  page: number;
  limit: number;
  search?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy: ProductSortBy;
  sortOrder: SortOrder;
  inStock?: boolean;
}

export interface ProductListResult {
  products: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
