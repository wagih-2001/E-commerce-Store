import api from '@/shared/api/client';
import type { ApiResponse } from '@/shared/api/types';
import type {
  CreateReviewPayload,
  ProductReview,
  ReviewSummary,
  ReviewsResponse
} from '../types/review.types';

export const reviewService = {
  async getLatest(limit = 100) {
    const response = await api.get<ApiResponse<ProductReview[]>>('/review', {
      params: { page: 1, limit }
    });

    return response.data.data ?? [];
  },

  async getByProduct(productId: string, page = 1, limit = 10) {
    const response = await api.get<ApiResponse<ProductReview[]>>(
      `/review/product/${productId}`,
      {
      params: { page, limit }
      }
    );

    return {
      data: response.data.data ?? [],
      pagination: response.data.pagination ?? {
        total: 0,
        page,
        limit,
        totalPages: 0
      }
    } satisfies ReviewsResponse;
  },

  async getSummary(productId: string) {
    const response = await api.get<ApiResponse<ReviewSummary>>(
      `/review/product/${productId}/summary`
    );

    return response.data.data;
  },

  async create(payload: CreateReviewPayload) {
    const response = await api.post<ApiResponse<ProductReview>>(
      '/review/create-review',
      payload
    );

    return response.data.data;
  }
};
