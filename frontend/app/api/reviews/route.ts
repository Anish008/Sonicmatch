import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { fetchReviewsForHeadphones, toRatingData } from '@/lib/reviewSources';
import { calculateReviewScore, calculateSiteAverage, ReviewScoreResult } from '@/lib/reviewScore';

export const dynamic = 'force-dynamic';
export const revalidate = 86400; // 24 hours

interface ReviewResponse {
  headphoneId: string;
  score: number | null;
  totalReviews: number;
  sources: Array<{
    source: 'bestbuy';
    rating: number;
    reviewCount: number;
    productUrl: string;
  }>;
}

let skuMapping: Record<string, string[]> | null = null;

async function loadSkuMapping(): Promise<Record<string, string[]>> {
  if (skuMapping) return skuMapping;

  const filePath = path.join(process.cwd(), 'public', 'data', 'sku-mapping.json');
  const content = await fs.readFile(filePath, 'utf-8');
  const parsed = JSON.parse(content);

  // Filter out comment keys and empty arrays
  skuMapping = {};
  for (const [key, value] of Object.entries(parsed)) {
    if (!key.startsWith('_') && Array.isArray(value) && value.length > 0) {
      skuMapping[key] = value as string[];
    }
  }

  return skuMapping;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ids = searchParams.get('ids')?.split(',').filter(Boolean);

  if (!ids || ids.length === 0) {
    return NextResponse.json({ error: 'Missing ids parameter' }, { status: 400 });
  }

  // Limit to 20 at a time to avoid API rate limits
  if (ids.length > 20) {
    return NextResponse.json({ error: 'Max 20 IDs per request' }, { status: 400 });
  }

  try {
    const mapping = await loadSkuMapping();

    // Filter to only requested IDs that have SKUs
    const relevantMapping: Record<string, string[]> = {};
    for (const id of ids) {
      if (mapping[id]) {
        relevantMapping[id] = mapping[id];
      }
    }

    if (Object.keys(relevantMapping).length === 0) {
      // No SKUs mapped for these headphones
      return NextResponse.json({
        reviews: ids.map(id => ({
          headphoneId: id,
          score: null,
          totalReviews: 0,
          sources: [],
        })),
      });
    }

    const reviewData = await fetchReviewsForHeadphones(relevantMapping);

    // Calculate site average from all fetched data
    const allRatings = Object.values(reviewData).flat().map(r => ({
      average: r.rating,
      count: r.reviewCount,
    }));
    const siteAverage = calculateSiteAverage(allRatings);

    // Build response
    const reviews: ReviewResponse[] = ids.map(id => {
      const sources = reviewData[id] || [];
      const ratingData = toRatingData(sources);
      const scoreResult = ratingData.length > 0
        ? calculateReviewScore(ratingData, siteAverage)
        : null;

      return {
        headphoneId: id,
        score: scoreResult?.score ?? null,
        totalReviews: scoreResult?.totalCount ?? 0,
        sources: sources.map(s => ({
          source: s.source,
          rating: s.rating,
          reviewCount: s.reviewCount,
          productUrl: s.productUrl,
        })),
      };
    });

    return NextResponse.json(
      { reviews, siteAverage },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}
