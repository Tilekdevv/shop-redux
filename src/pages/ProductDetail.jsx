import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useGetProductByIdQuery } from "../services/api";
import { addToCart } from "../store/slices/cartSlice";
import { toggleFavorite } from "../store/slices/favoritesSlice";
import {
  selectProductReviewsCount,
  selectProductAverageRating,
} from "../store/slices/reviewsSlice";
import { useToast } from "../components/common/ToastContainer";
import StarRating from "../components/common/StarRating";
import ReviewSummary from "../components/reviews/ReviewSummary";
import ReviewForm from "../components/reviews/ReviewForm";
import ReviewList from "../components/reviews/ReviewList";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const { data: product, isLoading, error } = useGetProductByIdQuery(id);

  const isFavorite = useSelector((state) =>
    state.favorites.items.some((item) => item.id === parseInt(id)),
  );
  const reviewsCount = useSelector((state) =>
    selectProductReviewsCount(state, id),
  );
  const averageRating = useSelector((state) =>
    selectProductAverageRating(state, id),
  );

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
      toast.success(`${product.name} добавлен в корзину!`);
    }
  };

  const handleToggleFavorite = () => {
    if (product) {
      dispatch(toggleFavorite(product));
      if (isFavorite) {
        toast.info(`${product.name} удален из избранного`);
      } else {
        toast.success(`${product.name} добавлен в избранное!`);
      }
    }
  };

  // Loading состояние
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
          <p className="text-xl text-gray-600">Загрузка товара...</p>
        </div>
      </div>
    );
  }

  // Error состояние
  if (error || !product) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <svg
            className="w-20 h-20 mx-auto text-red-500 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Товар не найден
          </h2>
          <p className="text-gray-600 mb-6">
            {error?.data || "Запрашиваемый товар не существует"}
          </p>
          <Link to="/" className="btn-primary">
            Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:text-blue-600">
          Главная
        </Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="card">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* Info */}
        <div className="space-y-6">
          {/* Category */}
          <span className="inline-block text-sm text-blue-600 font-semibold bg-blue-50 px-3 py-1 rounded-full">
            {product.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center space-x-3">
            <StarRating
              rating={
                reviewsCount > 0 ? parseFloat(averageRating) : product.rating
              }
              size="md"
            />
            <span className="text-lg font-medium text-gray-900">
              {reviewsCount > 0 ? averageRating : product.rating}
            </span>
            <span className="text-gray-600">
              ({reviewsCount > 0 ? reviewsCount : product.reviews}{" "}
              {reviewsCount === 1
                ? "отзыв"
                : reviewsCount < 5
                  ? "отзыва"
                  : "отзывов"}
              )
            </span>
          </div>

          {/* Price */}
          <div className="border-t border-b py-6">
            <div className="flex items-baseline space-x-4">
              <span className="text-4xl font-bold text-gray-900">
                {product.price.toLocaleString("ru-RU")} ₽
              </span>
            </div>
          </div>

          {/* Stock */}
          <div className="flex items-center space-x-2">
            {product.stock > 0 ? (
              <>
                <svg
                  className="w-5 h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-green-600 font-medium">
                  В наличии: {product.stock} шт.
                </span>
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5 text-red-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-red-600 font-medium">Нет в наличии</span>
              </>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Описание</h2>
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-6">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full btn-primary py-4 text-lg flex items-center justify-center ${
                product.stock === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <svg
                className="w-6 h-6 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {product.stock === 0 ? "Нет в наличии" : "Добавить в корзину"}
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleToggleFavorite}
                className={`btn-secondary py-4 text-lg flex items-center justify-center ${
                  isFavorite ? "bg-red-50 text-red-600 border-red-300" : ""
                }`}
              >
                <svg
                  className="w-6 h-6 mr-2"
                  fill={isFavorite ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {isFavorite ? "В избранном" : "В избранное"}
              </button>

              <Link
                to="/"
                className="btn-secondary py-4 text-lg flex items-center justify-center"
              >
                <svg
                  className="w-6 h-6 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Назад
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="card text-center">
          <svg
            className="w-12 h-12 mx-auto text-blue-600 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
            />
          </svg>
          <h3 className="font-bold text-gray-900 mb-2">Быстрая доставка</h3>
          <p className="text-sm text-gray-600">
            Доставим ваш заказ в течение 1-3 дней
          </p>
        </div>

        <div className="card text-center">
          <svg
            className="w-12 h-12 mx-auto text-blue-600 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <h3 className="font-bold text-gray-900 mb-2">Гарантия качества</h3>
          <p className="text-sm text-gray-600">Все товары сертифицированы</p>
        </div>

        <div className="card text-center">
          <svg
            className="w-12 h-12 mx-auto text-blue-600 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
            />
          </svg>
          <h3 className="font-bold text-gray-900 mb-2">Легкий возврат</h3>
          <p className="text-sm text-gray-600">14 дней на возврат товара</p>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 space-y-8">
        <h2 className="text-3xl font-bold text-gray-900 flex items-center">
          <svg
            className="w-8 h-8 mr-3 text-blue-600"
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
          Отзывы покупателей
        </h2>

        {/* Review Summary */}
        <ReviewSummary productId={id} />

        {/* Review Form */}
        <ReviewForm productId={id} />

        {/* Review List */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Все отзывы {reviewsCount > 0 && `(${reviewsCount})`}
          </h3>
          <ReviewList productId={id} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
