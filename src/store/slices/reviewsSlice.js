import { createSlice } from "@reduxjs/toolkit";

// Загрузка отзывов из localStorage
const loadReviewsFromStorage = () => {
  try {
    const savedReviews = localStorage.getItem("reviews");
    return savedReviews ? JSON.parse(savedReviews) : {};
  } catch (error) {
    console.error("Error loading reviews from localStorage:", error);
    return {};
  }
};

// Сохранение отзывов в localStorage
const saveReviewsToStorage = (reviews) => {
  try {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  } catch (error) {
    console.error("Error saving reviews to localStorage:", error);
  }
};

// Генерация уникального ID для отзыва
const generateReviewId = () => {
  return `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const initialState = {
  // Структура: { productId: [reviews] }
  byProduct: loadReviewsFromStorage(),
};

const reviewsSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    addReview: (state, action) => {
      const { productId, review } = action.payload;

      // Создаем новый отзыв с метаданными
      const newReview = {
        id: generateReviewId(),
        ...review,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Инициализируем массив отзывов для товара, если его нет
      if (!state.byProduct[productId]) {
        state.byProduct[productId] = [];
      }

      // Добавляем отзыв в начало массива (новые сверху)
      state.byProduct[productId].unshift(newReview);

      saveReviewsToStorage(state.byProduct);
    },
    updateReview: (state, action) => {
      const { productId, reviewId, updates } = action.payload;

      if (state.byProduct[productId]) {
        const reviewIndex = state.byProduct[productId].findIndex(
          (r) => r.id === reviewId,
        );

        if (reviewIndex !== -1) {
          state.byProduct[productId][reviewIndex] = {
            ...state.byProduct[productId][reviewIndex],
            ...updates,
            updatedAt: new Date().toISOString(),
          };

          saveReviewsToStorage(state.byProduct);
        }
      }
    },
    deleteReview: (state, action) => {
      const { productId, reviewId } = action.payload;

      if (state.byProduct[productId]) {
        state.byProduct[productId] = state.byProduct[productId].filter(
          (r) => r.id !== reviewId,
        );

        saveReviewsToStorage(state.byProduct);
      }
    },
    clearProductReviews: (state, action) => {
      const productId = action.payload;
      delete state.byProduct[productId];
      saveReviewsToStorage(state.byProduct);
    },
  },
});

export const { addReview, updateReview, deleteReview, clearProductReviews } =
  reviewsSlice.actions;

// Селекторы
export const selectProductReviews = (state, productId) =>
  state.reviews.byProduct[productId] || [];

export const selectProductReviewsCount = (state, productId) =>
  (state.reviews.byProduct[productId] || []).length;

export const selectProductAverageRating = (state, productId) => {
  const reviews = state.reviews.byProduct[productId] || [];
  if (reviews.length === 0) return 0;

  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return (sum / reviews.length).toFixed(1);
};

export const selectUserReviewForProduct = (state, productId, userId) => {
  const reviews = state.reviews.byProduct[productId] || [];
  return reviews.find((review) => review.userId === userId);
};

export default reviewsSlice.reducer;
