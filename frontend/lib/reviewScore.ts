/**
 * Review Score calculation using Bayesian averaging.
 *
 * Formula:
 *   adjusted = (200 * siteAverage + sum(rating * count)) / (200 + sum(count))
 *   score = round((adjusted - 1) / 4 * 100)
 *
 * The 200 prior weight pulls low-review products toward the site average,
 * preventing a 5-star product with 2 reviews from outranking a 4.6-star
 * product with 5,000 reviews.
 */

export interface RatingData {
  average: number;  // 1-5 star rating
  count: number;    // Number of reviews
}

export interface ReviewScoreResult {
  score: number;      // 0-100
  totalCount: number; // Total reviews across all sources
}

const PRIOR_WEIGHT = 200;
const MIN_REVIEWS = 10;

/**
 * Calculate a normalized review score (0-100) from rating data.
 * Returns null if total reviews < 10.
 */
export function calculateReviewScore(
  ratings: RatingData[],
  siteAverage: number
): ReviewScoreResult | null {
  const totalCount = ratings.reduce((sum, r) => sum + r.count, 0);

  if (totalCount < MIN_REVIEWS) {
    return null;
  }

  const weightedSum = ratings.reduce((sum, r) => sum + r.average * r.count, 0);
  const adjusted = (PRIOR_WEIGHT * siteAverage + weightedSum) / (PRIOR_WEIGHT + totalCount);

  // Map 1-5 scale to 0-100
  const score = Math.round(((adjusted - 1) / 4) * 100);

  return { score, totalCount };
}

/**
 * Calculate the site-wide average rating from all headphones with reviews.
 */
export function calculateSiteAverage(allRatings: RatingData[]): number {
  const withReviews = allRatings.filter(r => r.count > 0);
  if (withReviews.length === 0) return 4.0; // Default fallback

  const totalCount = withReviews.reduce((sum, r) => sum + r.count, 0);
  const weightedSum = withReviews.reduce((sum, r) => sum + r.average * r.count, 0);

  return weightedSum / totalCount;
}

// ============================================
// Tests (run with: npx tsx lib/reviewScore.ts)
// ============================================

if (typeof process !== 'undefined' && process.argv[1]?.includes('reviewScore')) {
  const SITE_AVERAGE = 4.3;

  const test = (name: string, fn: () => void) => {
    try {
      fn();
      console.log(`✓ ${name}`);
    } catch (e) {
      console.error(`✗ ${name}:`, e);
      process.exit(1);
    }
  };

  const expect = (actual: unknown) => ({
    toEqual(expected: unknown) {
      if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
      }
    },
    toBeNull() {
      if (actual !== null) {
        throw new Error(`Expected null, got ${JSON.stringify(actual)}`);
      }
    },
  });

  test('4.8 from 20 reviews = 84', () => {
    const result = calculateReviewScore([{ average: 4.8, count: 20 }], SITE_AVERAGE);
    expect(result).toEqual({ score: 84, totalCount: 20 });
  });

  test('4.6 from 5000 reviews = 90', () => {
    const result = calculateReviewScore([{ average: 4.6, count: 5000 }], SITE_AVERAGE);
    expect(result).toEqual({ score: 90, totalCount: 5000 });
  });

  test('< 10 reviews returns null', () => {
    const result = calculateReviewScore([{ average: 5.0, count: 5 }], SITE_AVERAGE);
    expect(result).toBeNull();
  });

  test('exactly 10 reviews works', () => {
    const result = calculateReviewScore([{ average: 4.5, count: 10 }], SITE_AVERAGE);
    expect(result?.totalCount).toEqual(10);
  });

  test('multiple sources combine correctly', () => {
    // 4.5 * 100 + 4.7 * 200 = 450 + 940 = 1390
    // adjusted = (200 * 4.3 + 1390) / (200 + 300) = (860 + 1390) / 500 = 4.5
    // score = round((4.5 - 1) / 4 * 100) = round(87.5) = 88
    const result = calculateReviewScore([
      { average: 4.5, count: 100 },
      { average: 4.7, count: 200 },
    ], SITE_AVERAGE);
    expect(result).toEqual({ score: 88, totalCount: 300 });
  });

  test('site average calculation', () => {
    const avg = calculateSiteAverage([
      { average: 4.0, count: 100 },
      { average: 4.6, count: 100 },
    ]);
    // (4.0 * 100 + 4.6 * 100) / 200 = 860 / 200 = 4.3
    expect(avg).toEqual(4.3);
  });

  console.log('\nAll tests passed!');
}
