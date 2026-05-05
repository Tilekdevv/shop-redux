import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerUser, clearError } from "../store/slices/authSlice";
import useFormValidation, { validationRules } from "../hooks/useFormValidation";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  // Валидация формы
  const { values, errors, touched, handleChange, handleBlur, validateAll } =
    useFormValidation(
      {
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      },
      {
        name: [
          validationRules.required("Имя"),
          validationRules.minLength(2),
          validationRules.maxLength(50),
        ],
        email: [validationRules.required("Email"), validationRules.email],
        password: [
          validationRules.required("Пароль"),
          validationRules.minLength(6),
          validationRules.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Пароль должен содержать заглавную букву, строчную букву и цифру",
          ),
        ],
        confirmPassword: [
          validationRules.required("Подтверждение пароля"),
          (value, allValues) =>
            validationRules.match("Пароли", allValues.password)(value),
        ],
      },
    );

  // Очистка ошибок при размонтировании
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Валидация всех полей
    if (!validateAll()) {
      return;
    }

    // Отправка данных (без confirmPassword)
    const { confirmPassword, ...userData } = values;
    const result = await dispatch(registerUser(userData));

    // Если успешно, редиректим
    if (registerUser.fulfilled.match(result)) {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Регистрация</h1>
          <p className="text-gray-600 mt-2">
            Создайте аккаунт для начала покупок
          </p>
        </div>

        {/* Глобальная ошибка от сервера */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-start">
            <svg
              className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Имя <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input-field ${
                touched.name && errors.name
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              placeholder="Иван Иванов"
              disabled={loading}
            />
            {touched.name && errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input-field ${
                touched.email && errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              placeholder="your@email.com"
              disabled={loading}
            />
            {touched.email && errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Пароль <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input-field ${
                touched.password && errors.password
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              placeholder="••••••••"
              disabled={loading}
            />
            {touched.password && errors.password && (
              <p className="mt-1 text-sm text-red-600">{errors.password}</p>
            )}
            {!errors.password && touched.password && (
              <p className="mt-1 text-xs text-gray-500">
                Минимум 6 символов, включая заглавную букву и цифру
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Подтвердите пароль <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input-field ${
                touched.confirmPassword && errors.confirmPassword
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              placeholder="••••••••"
              disabled={loading}
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Регистрация...
              </>
            ) : (
              "Зарегистрироваться"
            )}
          </button>
        </form>

        {/* Демо данные */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800 font-medium mb-2">
            💡 Демо режим
          </p>
          <p className="text-xs text-blue-700">
            Пример: Name123, test@example.com, Password1
          </p>
        </div>

        {/* Ссылка на вход */}
        <p className="text-center mt-6 text-gray-600">
          Уже есть аккаунт?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
