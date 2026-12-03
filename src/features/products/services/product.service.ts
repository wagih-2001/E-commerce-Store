import { api } from '@/shared/api';
import type { ApiResponse } from '@/shared/api/types';
import type {
  Product,
  ProductFilters,
  ProductListResult
} from '../types/product.types';

export const productService = {
  getProducts: async (filters: ProductFilters): Promise<ProductListResult> => {
    const response = await api.get<ApiResponse<Product[]>>('/product', {
      params: filters
    });

    return {
      products: response.data.data ?? [],
      pagination: response.data.pagination ?? {
        total: 0,
        page: filters.page,
        limit: filters.limit,
        totalPages: 0
      }
    };
  },

  getProductById: async (id: string): Promise<Product> => {
    const response = await api.get<ApiResponse<Product>>(`/product/${id}`);

    if (!response.data.data) {
      throw new Error('Product response is empty');
    }

    return response.data.data;
  }
};
