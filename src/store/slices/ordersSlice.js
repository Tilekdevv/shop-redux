import { createSlice } from "@reduxjs/toolkit";

// Загрузка заказов из localStorage
const loadOrdersFromStorage = () => {
  try {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  } catch (error) {
    console.error("Error loading orders from localStorage:", error);
    return [];
  }
};

// Сохранение заказов в localStorage
const saveOrdersToStorage = (orders) => {
  try {
    localStorage.setItem("orders", JSON.stringify(orders));
  } catch (error) {
    console.error("Error saving orders to localStorage:", error);
  }
};

// Генерация номера заказа
const generateOrderNumber = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `ORD-${timestamp}-${random}`;
};

const initialState = {
  items: loadOrdersFromStorage(),
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    createOrder: (state, action) => {
      const { userId, items, totalAmount, shippingAddress, paymentMethod } =
        action.payload;

      const newOrder = {
        id: generateOrderNumber(),
        userId,
        items,
        totalAmount,
        shippingAddress,
        paymentMethod,
        status: "processing",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        estimatedDelivery: new Date(
          Date.now() + 3 * 24 * 60 * 60 * 1000,
        ).toISOString(), // +3 дня
      };

      state.items.unshift(newOrder);
      saveOrdersToStorage(state.items);
    },
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const order = state.items.find((o) => o.id === orderId);

      if (order) {
        order.status = status;
        order.updatedAt = new Date().toISOString();

        if (status === "delivered") {
          order.deliveredAt = new Date().toISOString();
        }

        saveOrdersToStorage(state.items);
      }
    },
    cancelOrder: (state, action) => {
      const orderId = action.payload;
      const order = state.items.find((o) => o.id === orderId);

      if (order && order.status === "processing") {
        order.status = "cancelled";
        order.updatedAt = new Date().toISOString();
        order.cancelledAt = new Date().toISOString();
        saveOrdersToStorage(state.items);
      }
    },
    deleteOrder: (state, action) => {
      const orderId = action.payload;
      state.items = state.items.filter((o) => o.id !== orderId);
      saveOrdersToStorage(state.items);
    },
    clearOrders: (state) => {
      state.items = [];
      saveOrdersToStorage([]);
    },
  },
});

export const {
  createOrder,
  updateOrderStatus,
  cancelOrder,
  deleteOrder,
  clearOrders,
} = ordersSlice.actions;

// Селекторы
export const selectAllOrders = (state) => state.orders.items;

export const selectUserOrders = (state, userId) =>
  state.orders.items.filter((order) => order.userId === userId);

export const selectOrderById = (state, orderId) =>
  state.orders.items.find((order) => order.id === orderId);

export const selectOrdersByStatus = (state, userId, status) =>
  state.orders.items.filter(
    (order) => order.userId === userId && order.status === status,
  );

export const selectOrdersCount = (state, userId) =>
  state.orders.items.filter((order) => order.userId === userId).length;

export default ordersSlice.reducer;
