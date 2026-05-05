# 🔐 Система авторизации ShopApp

## 📋 Обзор

Полнофункциональная система авторизации с:

- ✅ Регистрацией и входом
- ✅ Защищенными роутами
- ✅ Валидацией форм
- ✅ Обработкой ошибок
- ✅ Состояниями загрузки
- ✅ Хранением токенов
- ✅ Автоматической верификацией

---

## 🏗️ Архитектура

### 1. Redux Store (authSlice)

**Состояние:**

```javascript
{
  user: {
    id: number,
    name: string,
    email: string,
    phone?: string,
    address?: string
  } | null,
  token: string | null,
  isAuthenticated: boolean,
  loading: boolean,
  error: string | null,
  initialized: boolean  // Флаг завершения верификации
}
```

**Async Thunks:**

- `loginUser` - Вход в систему
- `registerUser` - Регистрация
- `verifyAuth` - Верификация токена при загрузке

**Actions:**

- `logout` - Выход из системы
- `updateProfile` - Обновление профиля
- `clearError` - Очистка ошибок

---

## 🔄 Потоки данных

### Регистрация пользователя

```
┌─────────────────┐
│ Register Page   │
│ (Form Submit)   │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Валидация формы         │
│ (useFormValidation)     │
└────────┬────────────────┘
         │ ✓ Valid
         ▼
┌─────────────────────────┐
│ dispatch(registerUser)  │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Fake API Call           │
│ (1 секунда задержка)    │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Сохранение в            │
│ localStorage:           │
│ - token                 │
│ - user                  │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Redux State Update      │
│ - isAuthenticated=true  │
│ - user=data             │
│ - token=jwt             │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ navigate('/')           │
│ Редирект на главную     │
└─────────────────────────┘
```

### Вход в систему

```
┌─────────────────┐
│ Login Page      │
│ (Form Submit)   │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Валидация формы         │
└────────┬────────────────┘
         │ ✓ Valid
         ▼
┌─────────────────────────┐
│ dispatch(loginUser)     │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Fake API Call           │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Сохранение в            │
│ localStorage            │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Redux State Update      │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ navigate(from)          │
│ Редирект на исходную    │
│ страницу или главную    │
└─────────────────────────┘
```

### Верификация при загрузке

```
┌─────────────────┐
│ App Load        │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ AuthInitializer         │
│ useEffect               │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ dispatch(verifyAuth)    │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Чтение из localStorage: │
│ - token                 │
│ - user                  │
└────────┬────────────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
  Есть      Нет
    │         │
    ▼         ▼
┌────────┐ ┌────────┐
│Verify  │ │ Guest  │
│Token   │ │ Mode   │
└───┬────┘ └────────┘
    │
┌───┴────┐
│        │
▼        ▼
Valid   Invalid
│        │
▼        ▼
Auth    Logout
```

### Защищенные роуты

```
┌─────────────────┐
│ User navigates  │
│ to /profile     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ ProtectedRoute          │
│ Component               │
└────────┬────────────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
Checking   Initialized
    │         │
    ▼         │
┌────────┐    │
│Loading │    │
│Spinner │    │
└────────┘    │
              │
         ┌────┴────┐
         │         │
         ▼         ▼
    Authenticated  Not Auth
         │         │
         ▼         ▼
    ┌────────┐ ┌──────────┐
    │ Show   │ │ Redirect │
    │Content │ │to /login │
    └────────┘ └──────────┘
```

---

## 🛡️ Компоненты защиты

### ProtectedRoute

**Назначение:** Защита роутов, доступных только авторизованным пользователям

**Логика:**

1. Проверяет `initialized` - завершена ли верификация
2. Если нет - показывает загрузку
3. Если не авторизован - редирект на `/login` с сохранением пути
4. Если авторизован - показывает контент

**Использование:**

```jsx
<Route
  path="profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
```

### PublicRoute

**Назначение:** Роуты для неавторизованных (Login, Register)

**Логика:**

1. Если пользователь уже авторизован - редирект на главную
2. Иначе - показывает контент

**Использование:**

```jsx
<Route
  path="login"
  element={
    <PublicRoute>
      <Login />
    </PublicRoute>
  }
/>
```

---

## ✅ Валидация форм

### useFormValidation Hook

**Возможности:**

- Валидация в реальном времени
- Отслеживание touched полей
- Валидация при blur
- Валидация всей формы перед submit

**Правила валидации:**

```javascript
{
  required: (fieldName) => (value) => ...,
  email: (value) => ...,
  minLength: (min) => (value) => ...,
  maxLength: (max) => (value) => ...,
  match: (fieldName, compareValue) => (value) => ...,
  pattern: (regex, message) => (value) => ...,
}
```

**Пример использования:**

```javascript
const { values, errors, touched, handleChange, handleBlur, validateAll } =
  useFormValidation(
    { email: "", password: "" },
    {
      email: [validationRules.required("Email"), validationRules.email],
      password: [
        validationRules.required("Пароль"),
        validationRules.minLength(6),
      ],
    },
  );
```

---

## 🎨 UI/UX Особенности

### Состояния загрузки

**Login/Register:**

- Кнопка с анимированным спиннером
- Disabled состояние полей
- Текст "Вход..." / "Регистрация..."

**ProtectedRoute:**

- Полноэкранный спиннер
- Текст "Проверка авторизации..."

### Обработка ошибок

**Типы ошибок:**

1. **Валидация формы** - под каждым полем
2. **Серверные ошибки** - в верхней части формы
3. **Сетевые ошибки** - глобальное уведомление

**Визуальное оформление:**

- Красная рамка у невалидных полей
- Иконка ошибки
- Понятное сообщение

### Success состояния

**Profile Update:**

- Зеленое уведомление
- Автоматическое скрытие через 3 секунды
- Иконка галочки

---

## 💾 Хранение данных

### localStorage

**Сохраняемые данные:**

```javascript
{
  token: "fake-jwt-token-1234567890",
  user: {
    id: 1,
    name: "Иван Иванов",
    email: "ivan@example.com"
  }
}
```

**Операции:**

- **Сохранение:** При login/register
- **Чтение:** При загрузке приложения (verifyAuth)
- **Удаление:** При logout

---

## 🔧 API Имитация

### Fake API

**Методы:**

```javascript
fakeAPI.login(credentials);
fakeAPI.register(userData);
fakeAPI.verifyToken(token);
```

**Особенности:**

- Задержка 1 секунда (имитация сети)
- Всегда успешный ответ при корректных данных
- Генерация токена: `fake-jwt-token-${Date.now()}`

**Для production:**
Заменить на реальные API вызовы:

```javascript
// Вместо fakeAPI.login
const response = await axios.post("/api/auth/login", credentials);
```

---

## 🚀 Использование

### Регистрация

```javascript
// В компоненте
const dispatch = useDispatch();

const handleRegister = async () => {
  const result = await dispatch(
    registerUser({
      name: "Иван",
      email: "ivan@example.com",
      password: "Password123",
    }),
  );

  if (registerUser.fulfilled.match(result)) {
    // Успешно
  }
};
```

### Вход

```javascript
const result = await dispatch(
  loginUser({
    email: "ivan@example.com",
    password: "Password123",
  }),
);

if (loginUser.fulfilled.match(result)) {
  navigate("/");
}
```

### Выход

```javascript
dispatch(logout());
navigate("/");
```

### Проверка авторизации

```javascript
const { isAuthenticated, user } = useSelector((state) => state.auth);

if (isAuthenticated) {
  console.log("Пользователь:", user.name);
}
```

---

## 📝 Валидация паролей

### Требования к паролю (Register):

- ✅ Минимум 6 символов
- ✅ Заглавная буква (A-Z)
- ✅ Строчная буква (a-z)
- ✅ Цифра (0-9)

**Regex:**

```javascript
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;
```

---

## 🔐 Безопасность

### Текущая реализация (Demo):

- ⚠️ Токены хранятся в localStorage
- ⚠️ Нет реального шифрования
- ⚠️ Fake API без проверок

### Для Production:

1. **Токены:**
   - Использовать httpOnly cookies
   - Refresh tokens
   - Короткий срок жизни access token

2. **API:**
   - HTTPS обязательно
   - CSRF защита
   - Rate limiting

3. **Пароли:**
   - Хеширование на сервере (bcrypt)
   - Минимум 8 символов
   - Проверка на утечки (Have I Been Pwned)

4. **Дополнительно:**
   - 2FA (двухфакторная аутентификация)
   - Email верификация
   - Восстановление пароля
   - Логирование попыток входа

---

## 🧪 Тестирование

### Сценарии для тестирования:

1. **Регистрация:**
   - ✅ Успешная регистрация
   - ✅ Валидация полей
   - ✅ Несовпадение паролей
   - ✅ Уже существующий email

2. **Вход:**
   - ✅ Успешный вход
   - ✅ Неверные credentials
   - ✅ Редирект на исходную страницу

3. **Защищенные роуты:**
   - ✅ Доступ для авторизованных
   - ✅ Редирект для неавторизованных
   - ✅ Сохранение пути для редиректа

4. **Выход:**
   - ✅ Очистка данных
   - ✅ Редирект на главную
   - ✅ Недоступность защищенных роутов

5. **Персистентность:**
   - ✅ Сохранение при перезагрузке
   - ✅ Верификация токена
   - ✅ Очистка при невалидном токене

---

## 📚 Файлы системы

```
src/
├── store/
│   └── slices/
│       └── authSlice.js          # Redux логика
├── components/
│   └── auth/
│       ├── ProtectedRoute.jsx    # Защита роутов
│       └── PublicRoute.jsx       # Роуты для гостей
├── hooks/
│   └── useFormValidation.js      # Валидация форм
├── pages/
│   ├── Login.jsx                 # Страница входа
│   ├── Register.jsx              # Страница регистрации
│   └── Profile.jsx               # Профиль пользователя
└── App.jsx                       # Роутинг + инициализация
```

---

## 🎯 Следующие шаги

1. **Интеграция с backend:**
   - Заменить fake API на реальные endpoints
   - Добавить axios/fetch interceptors
   - Обработка refresh tokens

2. **Улучшения UX:**
   - Forgot password
   - Email verification
   - Social auth (Google, Facebook)

3. **Безопасность:**
   - Реализовать httpOnly cookies
   - Добавить CSRF tokens
   - Rate limiting на клиенте

4. **Тестирование:**
   - Unit тесты для authSlice
   - Integration тесты для форм
   - E2E тесты для auth flow

---

**Система авторизации готова к использованию! 🎉**
