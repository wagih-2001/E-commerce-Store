import api from '@/shared/api/client';
import type { CategoriesParams, Category } from '../types/category.types';

interface CategoriesApiResponse {
  success: boolean;
  statusCode: number;
  data: Category[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const categoryService = {
  async getAll(params: CategoriesParams = {}) {
    const response = await api.get<CategoriesApiResponse>('/category', {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 100
      }
    });

    return response.data.data;
  }
};
