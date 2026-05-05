import { createSlice } from "@reduxjs/toolkit";

// Моковые данные для демонстрации
const mockProducts = [
  {
    id: 1,
    name: "Смартфон Samsung Galaxy S24",
    price: 89990,
    image: "https://via.placeholder.com/300x300?text=Samsung+S24",
    category: "Электроника",
    description: "Флагманский смартфон с отличной камерой",
  },
  {
    id: 2,
    name: "Ноутбук MacBook Air M2",
    price: 129990,
    image: "https://via.placeholder.com/300x300?text=MacBook+Air",
    category: "Компьютеры",
    description: "Легкий и мощный ноутбук для работы",
  },
  {
    id: 3,
    name: "Наушники Sony WH-1000XM5",
    price: 34990,
    image: "https://via.placeholder.com/300x300?text=Sony+WH-1000XM5",
    category: "Аудио",
    description: "Беспроводные наушники с шумоподавлением",
  },
  {
    id: 4,
    name: "Умные часы Apple Watch Series 9",
    price: 44990,
    image: "https://via.placeholder.com/300x300?text=Apple+Watch",
    category: "Носимые устройства",
    description: "Умные часы с множеством функций",
  },
  {
    id: 5,
    name: "Планшет iPad Pro 12.9",
    price: 109990,
    image: "https://via.placeholder.com/300x300?text=iPad+Pro",
    category: "Планшеты",
    description: "Профессиональный планшет для творчества",
  },
  {
    id: 6,
    name: "Игровая консоль PlayStation 5",
    price: 54990,
    image: "https://via.placeholder.com/300x300?text=PS5",
    category: "Игры",
    description: "Игровая консоль нового поколения",
  },
];

const initialState = {
  items: mockProducts,
  filteredItems: mockProducts,
  loading: false,
  error: null,
  selectedCategory: "all",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
    },
    filterByCategory: (state, action) => {
      const category = action.payload;
      state.selectedCategory = category;

      if (category === "all") {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(
          (item) => item.category === category,
        );
      }
    },
    searchProducts: (state, action) => {
      const searchTerm = action.payload.toLowerCase();

      if (searchTerm === "") {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(
          (item) =>
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm),
        );
      }
    },
  },
});

export const { setProducts, filterByCategory, searchProducts } =
  productsSlice.actions;

export default productsSlice.reducer;
