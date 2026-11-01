import { cacheLife } from "next/cache";
import { siteConfig } from "@/content/site";
import type { Review, ReviewSummary } from "@/types/review";

const ENDPOINT = "https://api.featurable.com/v1/widgets";
const MAX_REVIEWS = 10;

interface FeaturableReview {
  reviewId: string;
  reviewer: { displayName: string; profilePhotoUrl?: string };
  starRating: number;
  comment?: string;
  createTime: string;
  reviewMediaItems?: { thumbnailUrl: string; videoUrl?: string }[];
}

interface FeaturableResponse {
  success: boolean;
  totalReviewCount: number;
  averageRating: number;
  reviews: FeaturableReview[];
}

const toReview = ({
  reviewId,
  reviewer,
  starRating,
  comment,
  createTime,
  reviewMediaItems = [],
}: FeaturableReview): Review => ({
  id: reviewId,
  name: reviewer.displayName,
  photoUrl: reviewer.profilePhotoUrl,
  rating: starRating,
  comment: comment?.trim() ?? "",
  media: reviewMediaItems.filter((item) => !item.videoUrl).map((item) => item.thumbnailUrl),
  createdAt: createTime,
});

export async function getGoogleReviews(): Promise<ReviewSummary | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });

  try {
    const response = await fetch(`${ENDPOINT}/${siteConfig.reviews.featurableWidgetId}`);
    if (!response.ok) return null;

    const json = (await response.json()) as FeaturableResponse;
    if (!json.success) return null;

    const reviews = json.reviews
      .map(toReview)
      .sort((a, b) => Number(!a.comment) - Number(!b.comment))
      .slice(0, MAX_REVIEWS);
    if (!reviews.length) return null;

    return { averageRating: json.averageRating, totalCount: json.totalReviewCount, reviews };
  } catch {
    return null;
  }
}

export const getFeaturedReview = (summary: ReviewSummary | null) =>
  summary?.reviews
    .filter((review) => review.comment)
    .reduce<Review | undefined>(
      (longest, review) => (!longest || review.comment.length > longest.comment.length ? review : longest),
      undefined,
    );
