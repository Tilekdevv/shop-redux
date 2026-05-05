import { useSelector } from "react-redux";
import {
  selectProductReviews,
  selectProductAverageRating,
} from "../../store/slices/reviewsSlice";
import StarRating from "../common/StarRating";

const ReviewSummary = ({ productId }) => {
  const reviews = useSelector((state) =>
    selectProductReviews(state, productId),
  );
  const averageRating = useSelector((state) =>
    selectProductAverageRating(state, productId),
  );

  // Подсчет отзывов по рейтингу
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage:
      reviews.length > 0
        ? (reviews.filter((r) => r.rating === rating).length / reviews.length) *
          100
        : 0,
  }));

  if (reviews.length === 0) {
    return null;
  }

  return (
    <div className="card bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Average Rating */}
        <div className="text-center md:border-r border-gray-300 md:pr-8">
          <div className="mb-4">
            <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {averageRating}
            </div>
            <StarRating rating={parseFloat(averageRating)} size="lg" />
          </div>
          <p className="text-gray-700 font-medium">
            На основе {reviews.length}{" "}
            {reviews.length === 1
              ? "отзыва"
              : reviews.length < 5
                ? "отзывов"
                : "отзывов"}
          </p>
        </div>

        {/* Right: Rating Distribution */}
        <div className="space-y-3">
          {ratingDistribution.map(({ rating, count, percentage }) => (
            <div key={rating} className="flex items-center space-x-3">
              {/* Stars */}
              <div className="flex items-center space-x-1 w-24">
                <span className="text-sm font-medium text-gray-700 w-4">
                  {rating}
                </span>
                <svg
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>

              {/* Progress bar */}
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-500 ease-out"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              {/* Count */}
              <span className="text-sm font-medium text-gray-700 w-8 text-right">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewSummary;
