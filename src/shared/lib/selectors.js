import { createSelector } from "@reduxjs/toolkit";

// ============================================
// Cart Selectors
// ============================================

export const selectCartItems = (state) => state.cart.items;

export const selectCartTotalQuantity = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantity, 0),
);

export const selectCartTotalPrice = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0),
);

export const selectCartItemById = (productId) =>
  createSelector([selectCartItems], (items) =>
    items.find((item) => item.id === productId),
  );

// ============================================
// Favorites Selectors
// ============================================

export const selectFavoritesItems = (state) => state.favorites.items;

export const selectFavoritesCount = createSelector(
  [selectFavoritesItems],
  (items) => items.length,
);

export const selectIsFavorite = (productId) =>
  createSelector([selectFavoritesItems], (items) =>
    items.some((item) => item.id === productId),
  );

// ============================================
// Reviews Selectors
// ============================================

export const selectReviewsByProduct = (state) => state.reviews.byProduct;

export const selectProductReviews = (productId) =>
  createSelector(
    [selectReviewsByProduct],
    (byProduct) => byProduct[productId] || [],
  );

export const selectProductReviewsCount = (productId) =>
  createSelector(
    [selectProductReviews(productId)],
    (reviews) => reviews.length,
  );

export const selectProductAverageRating = (productId) =>
  createSelector([selectProductReviews(productId)], (reviews) => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  });

// ============================================
// Orders Selectors
// ============================================

export const selectAllOrders = (state) => state.orders.items;

export const selectUserOrders = (userId) =>
  createSelector([selectAllOrders], (orders) =>
    orders.filter((order) => order.userId === userId),
  );

export const selectOrdersByStatus = (userId, status) =>
  createSelector([selectUserOrders(userId)], (orders) =>
    orders.filter((order) => order.status === status),
  );

export const selectOrdersCount = (userId) =>
  createSelector([selectUserOrders(userId)], (orders) => orders.length);

// ============================================
// Filter Selectors
// ============================================

export const selectFilterState = (state) => state.filter;

export const selectSelectedCategory = createSelector(
  [selectFilterState],
  (filter) => filter.selectedCategory,
);

export const selectAppliedPriceRange = createSelector(
  [selectFilterState],
  (filter) => filter.appliedPriceRange,
);

// ============================================
// Search Selectors
// ============================================

export const selectSearchQuery = (state) => state.search.searchQuery;

// ============================================
// Auth Selectors
// ============================================

export const selectAuthState = (state) => state.auth;

export const selectCurrentUser = createSelector(
  [selectAuthState],
  (auth) => auth.user,
);

export const selectIsAuthenticated = createSelector(
  [selectAuthState],
  (auth) => auth.isAuthenticated,
);

export const selectIsAdmin = createSelector(
  [selectCurrentUser],
  (user) => user?.role === "admin",
);

export const selectAuthLoading = createSelector(
  [selectAuthState],
  (auth) => auth.loading,
);

export const selectAuthError = createSelector(
  [selectAuthState],
  (auth) => auth.error,
);
