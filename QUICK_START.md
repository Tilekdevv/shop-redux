# ⚡ Быстрый старт - ShopApp

## 🚀 Запуск за 3 шага

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск dev-сервера

```bash
npm run dev
```

### 3. Открыть в браузере

```
http://localhost:5176
```

---

## 📚 Основные файлы для изучения

### Начните с этих файлов:

1. **`src/App.jsx`** - точка входа, роутинг
2. **`src/store/store.js`** - конфигурация Redux
3. **`src/pages/Home.jsx`** - главная страница
4. **`src/components/layout/Header.jsx`** - шапка сайта

---

## 🎯 Основные концепции

### Redux Toolkit - Управление состоянием

```javascript
// 1. Получение данных из store
const { user } = useSelector((state) => state.auth);
const { items } = useSelector((state) => state.cart);

// 2. Отправка действий
const dispatch = useDispatch();
dispatch(addToCart(product));
dispatch(logout());
```

### React Router - Навигация

```javascript
// 1. Ссылки
<Link to="/cart">Корзина</Link>;

// 2. Программная навигация
const navigate = useNavigate();
navigate("/profile");
```

### Tailwind CSS - Стилизация

```javascript
// Utility classes
<div className="bg-blue-600 text-white px-4 py-2 rounded-lg">
  Кнопка
</div>

// Кастомные классы
<button className="btn-primary">Войти</button>
```

---

## 🗂️ Структура проекта (упрощенная)

```
src/
├── components/
│   ├── common/          # Переиспользуемые компоненты
│   └── layout/          # Layout компоненты
├── pages/               # Страницы (роуты)
├── store/               # Redux Store
│   ├── store.js         # Конфигурация
│   └── slices/          # State slices
└── App.jsx              # Главный компонент
```

---

## 💡 Примеры использования

### Добавить товар в корзину

```javascript
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return <button onClick={handleAddToCart}>Добавить в корзину</button>;
}
```

### Проверить авторизацию

```javascript
import { useSelector } from "react-redux";

function Header() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <div>
      {isAuthenticated ? (
        <span>Привет, {user.name}!</span>
      ) : (
        <Link to="/login">Войти</Link>
      )}
    </div>
  );
}
```

### Создать новую страницу

```javascript
// 1. Создать файл src/pages/NewPage.jsx
function NewPage() {
  return <h1>Новая страница</h1>;
}
export default NewPage;

// 2. Добавить роут в App.jsx
<Route path="/new" element={<NewPage />} />

// 3. Добавить ссылку в Header.jsx
<Link to="/new">Новая страница</Link>
```

---

## 🔧 Полезные команды

```bash
# Разработка
npm run dev          # Запуск dev-сервера

# Production
npm run build        # Сборка для production
npm run preview      # Предпросмотр production сборки

# Линтинг
npm run lint         # Проверка кода
```

---

## 📖 Дополнительная документация

- **README.md** - Общая информация о проекте
- **PROJECT_STRUCTURE.md** - Детальное описание структуры
- **ARCHITECTURE.md** - Архитектура и потоки данных

---

## 🎓 Что изучить дальше

1. **Redux Toolkit** - https://redux-toolkit.js.org/
2. **React Router** - https://reactrouter.com/
3. **Tailwind CSS** - https://tailwindcss.com/
4. **React Hooks** - https://react.dev/reference/react

---

## 🐛 Частые вопросы

### Как добавить новый товар?

Отредактируйте `src/store/slices/productsSlice.js`, добавьте объект в массив `mockProducts`.

### Как изменить цвета?

Используйте Tailwind классы или отредактируйте `tailwind.config.js`.

### Как добавить API?

Создайте папку `src/services/` и используйте `fetch` или `axios` в Redux Toolkit thunks.

### Где хранятся данные?

В Redux Store (в памяти). Для персистентности используйте `redux-persist`.

---

**Готово! Начинайте разработку! 🚀**
