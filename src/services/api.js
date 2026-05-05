import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Fake API для демонстрации
// В production замените на реальный backend URL
const FAKE_API_DELAY = 800;

// Имитация базы данных - используем let для возможности переназначения
let productsDB = [
  {
    id: 1,
    name: "Смартфон Samsung Galaxy S24",
    price: 89990,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    category: "Электроника",
    description: "Флагманский смартфон с отличной камерой и мощным процессором",
    stock: 15,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Ноутбук MacBook Air M2",
    price: 129990,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    category: "Компьютеры",
    description: "Легкий и мощный ноутбук для работы и творчества",
    stock: 8,
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 3,
    name: "Наушники Sony WH-1000XM5",
    price: 34990,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Аудио",
    description: "Беспроводные наушники с активным шумоподавлением",
    stock: 23,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    name: "Умные часы Apple Watch Series 9",
    price: 44990,
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
    category: "Носимые устройства",
    description: "Умные часы с множеством функций для здоровья и фитнеса",
    stock: 12,
    rating: 4.6,
    reviews: 98,
  },
  {
    id: 5,
    name: "Планшет iPad Pro 12.9",
    price: 109990,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    category: "Планшеты",
    description: "Профессиональный планшет для творчества и работы",
    stock: 6,
    rating: 4.9,
    reviews: 67,
  },
  {
    id: 6,
    name: "Игровая консоль PlayStation 5",
    price: 54990,
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    category: "Игры",
    description: "Игровая консоль нового поколения с невероятной графикой",
    stock: 4,
    rating: 4.8,
    reviews: 234,
  },
];

// Fake API endpoints
const fakeApi = {
  // GET /products
  getProducts: async () => {
    await new Promise((resolve) => setTimeout(resolve, FAKE_API_DELAY));
    // Возвращаем копию массива
    return { data: [...productsDB] };
  },

  // GET /products/:id
  getProductById: async (id) => {
    await new Promise((resolve) => setTimeout(resolve, FAKE_API_DELAY));
    const product = productsDB.find((p) => p.id === parseInt(id));
    if (!product) {
      throw new Error("Товар не найден");
    }
    // Возвращаем копию объекта
    return { data: { ...product } };
  },

  // POST /products
  createProduct: async (newProduct) => {
    await new Promise((resolve) => setTimeout(resolve, FAKE_API_DELAY));
    const product = {
      ...newProduct,
      id: Math.max(...productsDB.map((p) => p.id), 0) + 1,
      rating: 0,
      reviews: 0,
    };
    // Создаем новый массив вместо изменения существующего
    productsDB = [...productsDB, product];
    return { data: product };
  },

  // PUT /products/:id
  updateProduct: async ({ id, ...updates }) => {
    await new Promise((resolve) => setTimeout(resolve, FAKE_API_DELAY));
    const index = productsDB.findIndex((p) => p.id === parseInt(id));
    if (index === -1) {
      throw new Error("Товар не найден");
    }
    // Создаем новый массив с обновленным товаром
    const updatedProduct = { ...productsDB[index], ...updates };
    productsDB = [
      ...productsDB.slice(0, index),
      updatedProduct,
      ...productsDB.slice(index + 1),
    ];
    return { data: updatedProduct };
  },

  // DELETE /products/:id
  deleteProduct: async (id) => {
    await new Promise((resolve) => setTimeout(resolve, FAKE_API_DELAY));
    const index = productsDB.findIndex((p) => p.id === parseInt(id));
    if (index === -1) {
      throw new Error("Товар не найден");
    }
    // Создаем новый массив без удаленного товара
    productsDB = productsDB.filter((p) => p.id !== parseInt(id));
    return { data: { id, success: true } };
  },
};

// RTK Query API
export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    // GET all products
    getProducts: builder.query({
      queryFn: async () => {
        try {
          const result = await fakeApi.getProducts();
          return { data: result.data };
        } catch (error) {
          return { error: { status: 500, data: error.message } };
        }
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Product", id })),
              { type: "Product", id: "LIST" },
            ]
          : [{ type: "Product", id: "LIST" }],
    }),

    // GET product by ID
    getProductById: builder.query({
      queryFn: async (id) => {
        try {
          const result = await fakeApi.getProductById(id);
          return { data: result.data };
        } catch (error) {
          return { error: { status: 404, data: error.message } };
        }
      },
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    // CREATE product
    createProduct: builder.mutation({
      queryFn: async (newProduct) => {
        try {
          const result = await fakeApi.createProduct(newProduct);
          return { data: result.data };
        } catch (error) {
          return { error: { status: 500, data: error.message } };
        }
      },
      invalidatesTags: [{ type: "Product", id: "LIST" }],
    }),

    // UPDATE product
    updateProduct: builder.mutation({
      queryFn: async ({ id, ...updates }) => {
        try {
          const result = await fakeApi.updateProduct({ id, ...updates });
          return { data: result.data };
        } catch (error) {
          return { error: { status: 500, data: error.message } };
        }
      },
      invalidatesTags: (result, error, { id }) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
    }),

    // DELETE product
    deleteProduct: builder.mutation({
      queryFn: async (id) => {
        try {
          const result = await fakeApi.deleteProduct(id);
          return { data: result.data };
        } catch (error) {
          return { error: { status: 500, data: error.message } };
        }
      },
      invalidatesTags: (result, error, id) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
    }),
  }),
});

// Export hooks
export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
