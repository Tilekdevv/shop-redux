import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addReview } from "../../store/slices/reviewsSlice";
import { useToast } from "../common/ToastContainer";
import StarRating from "../common/StarRating";

const ReviewForm = ({ productId, onSuccess }) => {
  const dispatch = useDispatch();
  const toast = useToast();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (rating === 0) {
      newErrors.rating = "Пожалуйста, выберите оценку";
    }

    if (!comment.trim()) {
      newErrors.comment = "Пожалуйста, напишите отзыв";
    } else if (comment.trim().length < 10) {
      newErrors.comment = "Отзыв должен содержать минимум 10 символов";
    } else if (comment.trim().length > 500) {
      newErrors.comment = "Отзыв не должен превышать 500 символов";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const review = {
        rating,
        comment: comment.trim(),
        userId: user?.id || "guest",
        userName: user?.name || "Гость",
        userEmail: user?.email || "",
      };

      dispatch(addReview({ productId, review }));

      toast.success("Отзыв успешно добавлен!");

      // Сброс формы
      setRating(0);
      setComment("");
      setErrors({});

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      toast.error("Ошибка при добавлении отзыва");
      console.error("Error adding review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="card bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-4">
          <svg
            className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">
              Войдите, чтобы оставить отзыв
            </h3>
            <p className="text-gray-700 text-sm mb-3">
              Только авторизованные пользователи могут оставлять отзывы
            </p>
            <a href="/login" className="btn-primary text-sm inline-block">
              Войти
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-6">
      <h3 className="text-xl font-bold text-gray-900 flex items-center">
        <svg
          className="w-6 h-6 mr-2 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
        Написать отзыв
      </h3>

      {/* Rating */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Ваша оценка <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center space-x-4">
          <StarRating
            rating={rating}
            size="xl"
            interactive={true}
            onRatingChange={setRating}
          />
          {rating > 0 && (
            <span className="text-lg font-semibold text-gray-900">
              {rating} из 5
            </span>
          )}
        </div>
        {errors.rating && (
          <p className="mt-2 text-sm text-red-600 flex items-center">
            <svg
              className="w-4 h-4 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {errors.rating}
          </p>
        )}
      </div>

      {/* Comment */}
      <div>
        <label
          htmlFor="comment"
          className="block text-sm font-semibold text-gray-900 mb-2"
        >
          Ваш отзыв <span className="text-red-500">*</span>
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={5}
          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
            errors.comment
              ? "border-red-300 focus:ring-red-500"
              : "border-gray-300 focus:ring-blue-500"
          }`}
          placeholder="Расскажите о своем опыте использования товара..."
          maxLength={500}
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm text-gray-500">
            {comment.length} / 500 символов
          </span>
          {errors.comment && (
            <p className="text-sm text-red-600 flex items-center">
              <svg
                className="w-4 h-4 mr-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.comment}
            </p>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          <span className="text-red-500">*</span> Обязательные поля
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex items-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Отправка...</span>
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
              <span>Отправить отзыв</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ReviewForm;
