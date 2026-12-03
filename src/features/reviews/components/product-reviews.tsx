'use client';

import { Star } from 'lucide-react';
import { useProductReviews } from '../hooks/use-product-reviews';
import { ReviewForm } from './review-form';

interface ProductReviewsProps {
  productId: string;
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const { reviews, summary, isLoading, isError } = useProductReviews(productId);

  return (
    <section id="reviews" className="mt-20 scroll-mt-8 border-t border-neutral-200 pt-12">
      <h2 className="text-2xl font-semibold text-neutral-950">
        Customer Reviews
      </h2>

      {isLoading ? (
        <p className="mt-6 text-sm text-neutral-500">Loading reviews...</p>
      ) : isError ? (
        <p className="mt-6 text-sm text-red-600">Unable to load reviews.</p>
      ) : (
        <>
          <div className="mt-6 rounded-xl bg-neutral-50 p-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-4xl font-semibold">
                {summary?.averageRating?.toFixed(1) ?? '0.0'}
              </span>

              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(value => (
                    <Star
                      key={value}
                      size={18}
                      className={
                        value <= Math.round(summary?.averageRating ?? 0)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-neutral-300'
                      }
                    />
                  ))}
                </div>

                <p className="mt-1 text-sm text-neutral-500">
                  Based on {summary?.totalReviews ?? 0} reviews
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {reviews.length === 0 ? (
              <p className="text-sm text-neutral-500">
                No reviews yet. Be the first to review this product.
              </p>
            ) : (
              reviews.map(review => (
                <article
                  key={review._id}
                  className="border-b border-neutral-200 pb-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-medium text-neutral-950">
                        {[review.user?.firstName, review.user?.lastName]
                          .filter(Boolean)
                          .join(' ') || 'Customer'}
                      </h3>

                      <p className="mt-1 text-xs text-neutral-500">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(value => (
                        <Star
                          key={value}
                          size={15}
                          className={
                            value <= review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-neutral-300'
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-neutral-600">
                    {review.comment}
                  </p>
                </article>
              ))
            )}
          </div>
        </>
      )}

      <div className="mt-12 rounded-xl border border-neutral-200 p-6">
        <ReviewForm productId={productId} />
      </div>
    </section>
  );
}
