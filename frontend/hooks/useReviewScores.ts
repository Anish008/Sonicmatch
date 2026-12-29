'use client';

import { useState, useEffect } from 'react';

interface ReviewSource {
  source: 'bestbuy';
  rating: number;
  reviewCount: number;
  productUrl: string;
}

interface ReviewData {
  headphoneId: string;
  score: number | null;
  totalReviews: number;
  sources: ReviewSource[];
}

interface UseReviewScoresResult {
  reviews: Record<string, ReviewData>;
  loading: boolean;
  error: string | null;
}

// ponytail: in-memory cache, persists across mounts
const cache: Record<string, ReviewData> = {};

export function useReviewScores(headphoneIds: string[]): UseReviewScoresResult {
  const [reviews, setReviews] = useState<Record<string, ReviewData>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (headphoneIds.length === 0) return;

    // Check which IDs need fetching
    const uncached = headphoneIds.filter(id => !cache[id]);

    // Return cached results immediately
    const cached: Record<string, ReviewData> = {};
    for (const id of headphoneIds) {
      if (cache[id]) cached[id] = cache[id];
    }
    if (Object.keys(cached).length > 0) {
      setReviews(prev => ({ ...prev, ...cached }));
    }

    if (uncached.length === 0) return;

    setLoading(true);
    setError(null);

    // Batch in groups of 20
    const batches: string[][] = [];
    for (let i = 0; i < uncached.length; i += 20) {
      batches.push(uncached.slice(i, i + 20));
    }

    Promise.all(
      batches.map(batch =>
        fetch(`/api/reviews?ids=${batch.join(',')}`)
          .then(res => res.ok ? res.json() : Promise.reject(res.statusText))
      )
    )
      .then(results => {
        const newReviews: Record<string, ReviewData> = {};
        for (const result of results) {
          if (result.reviews) {
            for (const review of result.reviews) {
              cache[review.headphoneId] = review;
              newReviews[review.headphoneId] = review;
            }
          }
        }
        setReviews(prev => ({ ...prev, ...newReviews }));
      })
      .catch(err => {
        setError(err.toString());
      })
      .finally(() => {
        setLoading(false);
      });
  }, [headphoneIds.join(',')]);

  return { reviews, loading, error };
}

// Single headphone convenience wrapper
export function useReviewScore(headphoneId: string | number): {
  score: number | null;
  totalReviews: number;
  sources: ReviewSource[];
  loading: boolean;
} {
  const { reviews, loading } = useReviewScores([String(headphoneId)]);
  const data = reviews[String(headphoneId)];
  return {
    score: data?.score ?? null,
    totalReviews: data?.totalReviews ?? 0,
    sources: data?.sources ?? [],
    loading,
  };
}
