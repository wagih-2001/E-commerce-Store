import api from '@/shared/api/client';
import type { Brand, BrandsParams } from '../types/brand.types';

interface BrandsApiResponse {
  success: boolean;
  statusCode: number;
  data: Brand[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const brandService = {
  async getAll(params: BrandsParams = {}) {
    const response = await api.get<BrandsApiResponse>('/brand', {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 100
      }
    });

    return response.data.data;
  }
};
