import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedCategory: "all",
  priceRange: {
    min: 0,
    max: 200000,
  },
  appliedPriceRange: {
    min: 0,
    max: 200000,
  },
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    applyPriceRange: (state) => {
      state.appliedPriceRange = { ...state.priceRange };
    },
    resetFilters: (state) => {
      state.selectedCategory = "all";
      state.priceRange = { min: 0, max: 200000 };
      state.appliedPriceRange = { min: 0, max: 200000 };
    },
  },
});

export const { setCategory, setPriceRange, applyPriceRange, resetFilters } =
  filterSlice.actions;

export default filterSlice.reducer;
