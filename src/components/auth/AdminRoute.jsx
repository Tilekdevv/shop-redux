import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const AdminRoute = ({ children }) => {
  const { isAuthenticated, user, initialized } = useSelector(
    (state) => state.auth,
  );

  // Ждем инициализации
  if (!initialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
          <p className="text-xl text-gray-600">Проверка доступа...</p>
        </div>
      </div>
    );
  }

  // Проверка авторизации
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Проверка роли администратора
  if (user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
            <svg
              className="w-16 h-16 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Доступ запрещен
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            У вас нет прав для доступа к этой странице. Требуются права
            администратора.
          </p>
          <a href="/" className="btn-primary inline-block">
            Вернуться на главную
          </a>
        </div>
      </div>
    );
  }

  return children;
};

export default AdminRoute;
