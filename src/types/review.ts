export interface Review {
  id: string;
  name: string;
  photoUrl?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReviewSummary {
  averageRating: number;
  totalCount: number;
  reviews: Review[];
}
