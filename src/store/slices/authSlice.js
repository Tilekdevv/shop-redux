import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Имитация API запросов
const fakeAPI = {
  login: async (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Проверка учетных данных
        if (credentials.email && credentials.password) {
          // Определяем роль на основе email
          const isAdmin = credentials.email === "admin@shop.com";

          // Имитация успешного входа
          resolve({
            user: {
              id: isAdmin ? 999 : 1,
              name: isAdmin ? "Администратор" : "Иван Иванов",
              email: credentials.email,
              role: isAdmin ? "admin" : "user",
            },
            token: "fake-jwt-token-" + Date.now(),
          });
        } else {
          reject(new Error("Неверный email или пароль"));
        }
      }, 1000);
    });
  },

  register: async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Проверка данных
        if (userData.email && userData.password && userData.name) {
          // Имитация успешной регистрации (всегда role: user)
          resolve({
            user: {
              id: Date.now(),
              name: userData.name,
              email: userData.email,
              role: "user",
            },
            token: "fake-jwt-token-" + Date.now(),
          });
        } else {
          reject(new Error("Заполните все обязательные поля"));
        }
      }, 1000);
    });
  },

  verifyToken: async (token) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (token && token.startsWith("fake-jwt-token")) {
          resolve({ valid: true });
        } else {
          reject(new Error("Недействительный токен"));
        }
      }, 500);
    });
  },
};

// Async thunks
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fakeAPI.login(credentials);
      // Сохраняем токен в localStorage
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await fakeAPI.register(userData);
      // Сохраняем токен в localStorage
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const verifyAuth = createAsyncThunk(
  "auth/verify",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");

      if (!token || !user) {
        throw new Error("Нет сохраненных данных");
      }

      await fakeAPI.verifyToken(token);

      return {
        user: JSON.parse(user),
        token,
      };
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return rejectWithValue(error.message);
    }
  },
);

// Загрузка начального состояния из localStorage
const loadInitialState = () => {
  try {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      return {
        user: JSON.parse(user),
        token,
        isAuthenticated: true,
        loading: false,
        error: null,
        initialized: false, // Требуется верификация
      };
    }
  } catch (error) {
    console.error("Ошибка загрузки данных из localStorage:", error);
  }

  return {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    initialized: true,
  };
};

const initialState = loadInitialState();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      state.initialized = true;

      // Очищаем localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },

    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        // Обновляем в localStorage
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
        state.initialized = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка входа";
        state.isAuthenticated = false;
      });

    // Register
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
        state.initialized = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка регистрации";
        state.isAuthenticated = false;
      });

    // Verify Auth
    builder
      .addCase(verifyAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(verifyAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.initialized = true;
      })
      .addCase(verifyAuth.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.initialized = true;
      });
  },
});

export const { logout, updateProfile, clearError } = authSlice.actions;

export default authSlice.reducer;
