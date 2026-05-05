import { useSelector } from "react-redux";
import { selectProductReviews } from "../../store/slices/reviewsSlice";
import StarRating from "../common/StarRating";

const ReviewList = ({ productId }) => {
  const reviews = useSelector((state) =>
    selectProductReviews(state, productId),
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      return "Сегодня";
    } else if (diffInDays === 1) {
      return "Вчера";
    } else if (diffInDays < 7) {
      return `${diffInDays} ${diffInDays === 1 ? "день" : diffInDays < 5 ? "дня" : "дней"} назад`;
    } else {
      return date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }
  };

  if (reviews.length === 0) {
    return (
      <div className="card bg-gray-50 text-center py-12">
        <div className="w-20 h-20 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Пока нет отзывов
        </h3>
        <p className="text-gray-600">
          Будьте первым, кто оставит отзыв об этом товаре
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review, index) => (
        <div
          key={review.id}
          style={{ animationDelay: `${index * 50}ms` }}
          className="card hover:shadow-lg transition-shadow duration-300 animate-scale-in"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start space-x-4">
              {/* Avatar */}
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-md">
                {review.userName.charAt(0).toUpperCase()}
              </div>

              {/* User info */}
              <div>
                <h4 className="font-semibold text-gray-900 text-lg">
                  {review.userName}
                </h4>
                <div className="flex items-center space-x-3 mt-1">
                  <StarRating rating={review.rating} size="sm" />
                  <span className="text-sm text-gray-500">
                    {formatDate(review.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Rating badge */}
            <div className="flex items-center space-x-1 bg-yellow-50 px-3 py-1 rounded-full">
              <svg
                className="w-5 h-5 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-bold text-gray-900">{review.rating}</span>
            </div>
          </div>

          {/* Comment */}
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {review.comment}
          </p>

          {/* Footer */}
          {review.updatedAt !== review.createdAt && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 italic">
                Отредактировано {formatDate(review.updatedAt)}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
