import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile, logout } from "../store/slices/authSlice";
import useFormValidation, { validationRules } from "../hooks/useFormValidation";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Валидация формы
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    setValues,
  } = useFormValidation(
    {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
    },
    {
      name: [
        validationRules.required("Имя"),
        validationRules.minLength(2),
        validationRules.maxLength(50),
      ],
      email: [validationRules.required("Email"), validationRules.email],
      phone: [
        validationRules.pattern(
          /^[\d\s\-\+\(\)]*$/,
          "Некорректный формат телефона",
        ),
      ],
    },
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    // Валидация всех полей
    if (!validateAll()) {
      return;
    }

    // Обновление профиля
    dispatch(updateProfile(values));
    setIsEditing(false);
    setSaveSuccess(true);

    // Скрываем сообщение об успехе через 3 секунды
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  const handleCancel = () => {
    // Восстанавливаем исходные значения
    setValues({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    if (window.confirm("Вы уверены, что хотите выйти?")) {
      dispatch(logout());
      navigate("/");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Профиль</h1>
            <p className="text-gray-600 mt-1">Управление личными данными</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary flex items-center"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Выйти
          </button>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center">
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Профиль успешно обновлен!</span>
          </div>
        )}

        {!isEditing ? (
          /* View Mode */
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Имя
                </label>
                <p className="text-lg text-gray-900">{user?.name}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Email
                </label>
                <p className="text-lg text-gray-900">{user?.email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Телефон
                </label>
                <p className="text-lg text-gray-900">
                  {user?.phone || (
                    <span className="text-gray-400 italic">Не указан</span>
                  )}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  ID пользователя
                </label>
                <p className="text-lg text-gray-900">#{user?.id}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Адрес доставки
              </label>
              <p className="text-lg text-gray-900">
                {user?.address || (
                  <span className="text-gray-400 italic">Не указан</span>
                )}
              </p>
            </div>

            <div className="pt-6 border-t">
              <button
                onClick={() => setIsEditing(true)}
                className="btn-primary flex items-center"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Редактировать профиль
              </button>
            </div>
          </div>
        ) : (
          /* Edit Mode */
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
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
                />
                {touched.email && errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Телефон
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`input-field ${
                    touched.phone && errors.phone
                      ? "border-red-500 focus:ring-red-500"
                      : ""
                  }`}
                  placeholder="+7 (999) 999-99-99"
                />
                {touched.phone && errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Address */}
            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Адрес доставки
              </label>
              <textarea
                id="address"
                name="address"
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                className="input-field"
                rows="3"
                placeholder="Город, улица, дом, квартира"
              />
            </div>

            {/* Buttons */}
            <div className="flex space-x-4 pt-6 border-t">
              <button type="submit" className="btn-primary flex items-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Сохранить изменения
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="btn-secondary"
              >
                Отмена
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Additional Info Card */}
      <div className="card mt-6 bg-blue-50">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          💡 Информация
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Ваши данные хранятся локально в браузере</li>
          <li>• Обновление профиля происходит мгновенно</li>
          <li>• При выходе данные сохраняются</li>
        </ul>
      </div>
    </div>
  );
};

export default Profile;
