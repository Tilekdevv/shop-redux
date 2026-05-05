import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";
import searchReducer from "./slices/searchSlice";
import filterReducer from "./slices/filterSlice";
import favoritesReducer from "./slices/favoritesSlice";
import reviewsReducer from "./slices/reviewsSlice";
import ordersReducer from "./slices/ordersSlice";
import { productsApi } from "../services/api";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    search: searchReducer,
    filter: filterReducer,
    favorites: favoritesReducer,
    reviews: reviewsReducer,
    orders: ordersReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});
