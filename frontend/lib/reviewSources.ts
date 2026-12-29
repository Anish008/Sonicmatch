/**
 * Review data fetching from Best Buy API.
 *
 * Terms compliance:
 * - 24-hour cache (within 72-hour limit)
 * - Must display Best Buy logo on pages using this data
 * - Attribution: "as received from Best Buy"
 */

import { RatingData } from './reviewScore';

export interface ReviewData {
  source: 'bestbuy';
  sku: string;
  rating: number;      // 1-5 stars
  reviewCount: number;
  productName: string;
  productUrl: string;
  fetchedAt: number;   // timestamp
}

interface CacheEntry {
  data: ReviewData | null;
  fetchedAt: number;
}

// ponytail: in-memory cache, add Redis if multi-instance
const cache = new Map<string, CacheEntry>();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Fetch review data from Best Buy API.
 * Returns null if product not found or API error.
 */
export async function fetchBestBuyReviews(sku: string): Promise<ReviewData | null> {
  const cached = cache.get(sku);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
    return cached.data;
  }

  const apiKey = process.env.BESTBUY_API_KEY;
  if (!apiKey) {
    console.warn('BESTBUY_API_KEY not configured');
    return null;
  }

  try {
    const url = `https://api.bestbuy.com/v1/products/${sku}.json?apiKey=${apiKey}&show=sku,name,customerReviewAverage,customerReviewCount,url`;
    const res = await fetch(url, { next: { revalidate: CACHE_TTL / 1000 } });

    if (!res.ok) {
      if (res.status === 404) {
        cache.set(sku, { data: null, fetchedAt: Date.now() });
        return null;
      }
      throw new Error(`Best Buy API error: ${res.status}`);
    }

    const product = await res.json();

    if (!product.customerReviewAverage || !product.customerReviewCount) {
      cache.set(sku, { data: null, fetchedAt: Date.now() });
      return null;
    }

    const data: ReviewData = {
      source: 'bestbuy',
      sku,
      rating: product.customerReviewAverage,
      reviewCount: product.customerReviewCount,
      productName: product.name,
      productUrl: product.url,
      fetchedAt: Date.now(),
    };

    cache.set(sku, { data, fetchedAt: Date.now() });
    return data;
  } catch (err) {
    console.error(`Failed to fetch Best Buy reviews for SKU ${sku}:`, err);
    return null;
  }
}

/**
 * Convert ReviewData to RatingData for score calculation.
 */
export function toRatingData(reviews: ReviewData[]): RatingData[] {
  return reviews.map(r => ({
    average: r.rating,
    count: r.reviewCount,
  }));
}

/**
 * Batch fetch reviews for multiple SKUs.
 * Returns map of headphoneId -> ReviewData[].
 */
export async function fetchReviewsForHeadphones(
  skuMapping: Record<string, string[]> // headphoneId -> [sku1, sku2, ...]
): Promise<Record<string, ReviewData[]>> {
  const results: Record<string, ReviewData[]> = {};

  // Fetch all SKUs in parallel
  const entries = Object.entries(skuMapping);
  const allFetches = entries.flatMap(([headphoneId, skus]) =>
    skus.map(async sku => {
      const data = await fetchBestBuyReviews(sku);
      return { headphoneId, data };
    })
  );

  const fetched = await Promise.all(allFetches);

  for (const { headphoneId, data } of fetched) {
    if (!results[headphoneId]) {
      results[headphoneId] = [];
    }
    if (data) {
      results[headphoneId].push(data);
    }
  }

  return results;
}
