import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store/store";
import { verifyAuth } from "./store/slices/authSlice";
import { ToastProvider } from "./components/common/ToastContainer";
import { ROUTES } from "./shared/config/constants";

// Layout
import MainLayout from "./components/layout/MainLayout";

// Auth Components (не lazy, нужны сразу)
import ProtectedRoute from "./components/auth/ProtectedRoute";
import PublicRoute from "./components/auth/PublicRoute";
import AdminRoute from "./components/auth/AdminRoute";

// Lazy loaded pages
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Profile = lazy(() => import("./pages/Profile"));
const Cart = lazy(() => import("./pages/Cart"));
const About = lazy(() => import("./pages/About"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const AdminProducts = lazy(() => import("./pages/AdminProducts"));
const Favorites = lazy(() => import("./pages/Favorites"));
const Orders = lazy(() => import("./pages/Orders"));

// Loading Fallback Component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
      <p className="text-xl text-gray-600">Загрузка...</p>
    </div>
  </div>
);

// Компонент для инициализации авторизации
function AuthInitializer({ children }) {
  const dispatch = useDispatch();
  const { initialized } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!initialized) {
      dispatch(verifyAuth());
    }
  }, [dispatch, initialized]);

  return children;
}

// Обертка для lazy loaded компонентов
const LazyPage = ({ component: Component }) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

function AppContent() {
  return (
    <Router>
      <ToastProvider>
        <AuthInitializer>
          <Routes>
            <Route path={ROUTES.HOME} element={<MainLayout />}>
              {/* Публичные роуты */}
              <Route index element={<LazyPage component={Home} />} />
              <Route
                path={ROUTES.ABOUT}
                element={<LazyPage component={About} />}
              />
              <Route
                path={ROUTES.CART}
                element={<LazyPage component={Cart} />}
              />
              <Route
                path={ROUTES.FAVORITES}
                element={<LazyPage component={Favorites} />}
              />
              <Route
                path={ROUTES.PRODUCT_DETAIL}
                element={<LazyPage component={ProductDetail} />}
              />

              {/* Admin routes */}
              <Route
                path={ROUTES.ADMIN_PRODUCTS}
                element={
                  <AdminRoute>
                    <LazyPage component={AdminProducts} />
                  </AdminRoute>
                }
              />

              {/* Роуты только для неавторизованных */}
              <Route
                path={ROUTES.LOGIN}
                element={
                  <PublicRoute>
                    <LazyPage component={Login} />
                  </PublicRoute>
                }
              />
              <Route
                path={ROUTES.REGISTER}
                element={
                  <PublicRoute>
                    <LazyPage component={Register} />
                  </PublicRoute>
                }
              />

              {/* Защищенные роуты (только для авторизованных) */}
              <Route
                path={ROUTES.PROFILE}
                element={
                  <ProtectedRoute>
                    <LazyPage component={Profile} />
                  </ProtectedRoute>
                }
              />
              <Route
                path={ROUTES.ORDERS}
                element={
                  <ProtectedRoute>
                    <LazyPage component={Orders} />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </AuthInitializer>
      </ToastProvider>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
