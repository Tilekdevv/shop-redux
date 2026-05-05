import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

// Компонент для страниц, доступных только неавторизованным пользователям
// (Login, Register) - если пользователь уже авторизован, редиректим на главную
const PublicRoute = ({ children }) => {
  const { isAuthenticated, initialized } = useSelector((state) => state.auth);

  // Если уже авторизован, редиректим на главную
  if (initialized && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRoute;
