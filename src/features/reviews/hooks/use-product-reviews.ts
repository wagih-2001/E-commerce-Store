import { useQuery } from '@tanstack/react-query';
import { reviewService } from '../services/review.service';

export function useProductReviews(productId: string) {
  const reviewsQuery = useQuery({
    queryKey: ['reviews', 'product', productId],
    queryFn: () => reviewService.getByProduct(productId),
    enabled: Boolean(productId)
  });

  const summaryQuery = useQuery({
    queryKey: ['reviews', 'summary', productId],
    queryFn: () => reviewService.getSummary(productId),
    enabled: Boolean(productId)
  });

  return {
    reviews: reviewsQuery.data?.data ?? [],
    pagination: reviewsQuery.data?.pagination,
    summary: summaryQuery.data,
    isLoading: reviewsQuery.isPending || summaryQuery.isPending,
    isError: reviewsQuery.isError || summaryQuery.isError
  };
}
