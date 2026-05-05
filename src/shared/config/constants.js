// API Configuration
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";
export const API_TIMEOUT = 10000;

// Routes
export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CART: "/cart",
  FAVORITES: "/favorites",
  ORDERS: "/orders",
  PROFILE: "/profile",
  LOGIN: "/login",
  REGISTER: "/register",
  PRODUCT_DETAIL: "/products/:id",
  ADMIN_PRODUCTS: "/admin/products",
};

// User Roles
export const USER_ROLES = {
  USER: "user",
  ADMIN: "admin",
};

// Order Statuses
export const ORDER_STATUSES = {
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
  CART: "cart",
  FAVORITES: "favorites",
  REVIEWS: "reviews",
  ORDERS: "orders",
};

// Validation Rules
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 50,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 50,
  MIN_REVIEW_LENGTH: 10,
  MAX_REVIEW_LENGTH: 500,
  MIN_PRODUCT_NAME_LENGTH: 3,
  MAX_PRODUCT_NAME_LENGTH: 100,
  MIN_PRODUCT_DESCRIPTION_LENGTH: 10,
  MAX_PRODUCT_DESCRIPTION_LENGTH: 500,
};

// Debounce Delays
export const DEBOUNCE_DELAYS = {
  SEARCH: 300,
  FILTER: 200,
  RESIZE: 150,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  PAGE_SIZE_OPTIONS: [12, 24, 48],
};

// Toast Configuration
export const TOAST_DURATION = 3000;

// Animation Durations
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Breakpoints (должны совпадать с Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
};

// Product Categories
export const PRODUCT_CATEGORIES = [
  "Электроника",
  "Компьютеры",
  "Аудио",
  "Носимые устройства",
  "Планшеты",
  "Игры",
];

// Admin Credentials (для демо)
export const ADMIN_EMAIL = "admin@shop.com";
