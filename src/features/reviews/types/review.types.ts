import type { Product } from '@/features/products/types/product.types';

export interface ReviewUser {
  firstName?: string;
  lastName?: string;
  email?: string;
}

export interface ProductReview {
  _id: string;
  rating: number;
  comment: string;
  user: ReviewUser;
  createdAt: string;
  product?: Product | string;
}

export interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: Record<string, number>;
}

export interface CreateReviewPayload {
  productId: string;
  rating: number;
  comment: string;
}

export interface ReviewsResponse {
  data: ProductReview[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
