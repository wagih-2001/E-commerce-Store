'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { getApiError } from '@/shared/api/error-handler';

import { reviewService } from '../services/review.service';
import { queryKeys } from '@/shared/api/query-keys';

interface ReviewFormProps {
  productId: string;
}

export function ReviewForm({ productId }: ReviewFormProps) {
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');

  const mutation = useMutation({
    mutationFn: () =>
      reviewService.create({
        productId,
        rating,
        comment: comment.trim()
      }),

    onSuccess: async () => {
      setComment('');
      setRating(5);
      setMessage('Your review has been submitted successfully.');

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.reviews.latest()
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.reviews.product(productId)
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.reviews.summary(productId)
        })
      ]);
    },

    onError: error => {
      setMessage(getApiError(error));
    }
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');

    if (!comment.trim()) {
      setMessage('Please write your review.');
      return;
    }

    mutation.mutate();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-neutral-950">Write a review</h3>

      {!isAuthenticated ? (
        <p className="text-sm text-neutral-600">
          <Link
            href={`/login?returnTo=${encodeURIComponent(`/products/${productId}`)}`}
            className="font-medium underline underline-offset-4"
          >
            Sign in
          </Link>{' '}
          to share your review.
        </p>
      ) : (
        <>

      <div>
        <p className="mb-2 text-sm text-neutral-600">Your rating</p>

        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map(value => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} stars`}
            >
              <Star
                size={23}
                className={
                  value <= rating
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-neutral-300'
                }
              />
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={comment}
        onChange={event => setComment(event.target.value)}
        rows={4}
        maxLength={1000}
        placeholder="Share your experience with this product..."
        className="w-full rounded-lg border border-neutral-200 p-3 text-sm outline-none focus:border-neutral-900"
      />

      {message && <p className="text-sm text-neutral-600">{message}</p>}

      <button
        type="submit"
        disabled={mutation.isPending || !comment.trim()}
        className="rounded-lg bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {mutation.isPending ? 'Submitting...' : 'Submit review'}
      </button>
        </>
      )}
    </form>
  );
}
