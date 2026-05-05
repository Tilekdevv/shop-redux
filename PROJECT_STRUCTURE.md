# Структура проекта ShopApp

## 📁 Архитектура проекта

Проект использует **Feature-based архитектуру** с элементами **Feature-Sliced Design (FSD)**, что обеспечивает масштабируемость и удобство поддержки.

```
shop-app/
├── public/                    # Статические файлы
├── src/
│   ├── components/           # Переиспользуемые компоненты
│   │   ├── common/          # Общие UI компоненты
│   │   │   ├── ProductCard.jsx    # Карточка товара
│   │   │   └── CartItem.jsx       # Элемент корзины
│   │   └── layout/          # Компоненты макета
│   │       ├── Header.jsx         # Шапка сайта
│   │       └── MainLayout.jsx     # Основной layout
│   │
│   ├── pages/               # Страницы приложения
│   │   ├── Home.jsx         # Главная страница с каталогом
│   │   ├── Login.jsx        # Страница входа
│   │   ├── Register.jsx     # Страница регистрации
│   │   ├── Profile.jsx      # Профиль пользователя
│   │   ├── Cart.jsx         # Корзина покупок
│   │   └── About.jsx        # О компании
│   │
│   ├── store/               # Redux Store
│   │   ├── store.js         # Конфигурация store
│   │   └── slices/          # Redux Toolkit slices
│   │       ├── authSlice.js      # Управление аутентификацией
│   │       ├── cartSlice.js      # Управление корзиной
│   │       └── productsSlice.js  # Управление товарами
│   │
│   ├── App.jsx              # Главный компонент с роутингом
│   ├── main.jsx             # Точка входа приложения
│   └── index.css            # Глобальные стили + Tailwind
│
├── tailwind.config.js       # Конфигурация Tailwind CSS
├── postcss.config.js        # Конфигурация PostCSS
├── vite.config.js           # Конфигурация Vite
└── package.json             # Зависимости проекта
```

---

## 🎯 Описание слоев архитектуры

### 1. **Components** - Компоненты

#### `components/common/` - Общие переиспользуемые компоненты

- **ProductCard.jsx** - Карточка товара с кнопкой добавления в корзину
- **CartItem.jsx** - Элемент корзины с управлением количеством

#### `components/layout/` - Компоненты макета

- **Header.jsx** - Шапка сайта с навигацией, корзиной и авторизацией
- **MainLayout.jsx** - Основной layout с Header, Footer и Outlet для страниц

---

### 2. **Pages** - Страницы

Каждая страница - это отдельный роут приложения:

- **Home.jsx** - Главная страница с каталогом товаров, поиском и фильтрацией
- **Login.jsx** - Форма входа в систему
- **Register.jsx** - Форма регистрации нового пользователя
- **Profile.jsx** - Профиль пользователя с возможностью редактирования
- **Cart.jsx** - Корзина покупок с расчетом итоговой суммы
- **About.jsx** - Информация о компании

---

### 3. **Store** - Redux Store

#### `store.js` - Конфигурация Redux Store

Центральное хранилище состояния приложения, объединяющее все slices.

#### `slices/` - Redux Toolkit Slices

**authSlice.js** - Управление аутентификацией

- **State:**
  - `user` - данные пользователя
  - `isAuthenticated` - статус авторизации
  - `loading` - индикатор загрузки
  - `error` - ошибки
- **Actions:**
  - `loginStart/Success/Failure` - вход в систему
  - `registerStart/Success/Failure` - регистрация
  - `logout` - выход
  - `updateProfile` - обновление профиля

**cartSlice.js** - Управление корзиной

- **State:**
  - `items` - товары в корзине
  - `totalQuantity` - общее количество товаров
  - `totalPrice` - общая стоимость
- **Actions:**
  - `addToCart` - добавить товар
  - `removeFromCart` - удалить товар
  - `increaseQuantity` - увеличить количество
  - `decreaseQuantity` - уменьшить количество
  - `clearCart` - очистить корзину

**productsSlice.js** - Управление товарами

- **State:**
  - `items` - все товары
  - `filteredItems` - отфильтрованные товары
  - `selectedCategory` - выбранная категория
- **Actions:**
  - `setProducts` - установить список товаров
  - `filterByCategory` - фильтрация по категории
  - `searchProducts` - поиск товаров

---

## 🛠 Технологический стек

### Core

- **React 19** - UI библиотека
- **Vite** - Сборщик и dev-сервер

### State Management

- **Redux Toolkit** - Управление состоянием
- **React Redux** - Интеграция Redux с React

### Routing

- **React Router DOM** - Клиентская маршрутизация

### Styling

- **Tailwind CSS** - Utility-first CSS фреймворк
- **PostCSS** - Обработка CSS
- **Autoprefixer** - Автоматические вендорные префиксы

---

## 🚀 Запуск проекта

### Установка зависимостей

```bash
npm install
```

### Запуск dev-сервера

```bash
npm run dev
```

### Сборка для production

```bash
npm run build
```

### Предварительный просмотр production сборки

```bash
npm run preview
```

---

## 🎨 Tailwind CSS - Кастомные классы

В `index.css` определены переиспользуемые классы:

- **`.btn-primary`** - Основная кнопка (синяя)
- **`.btn-secondary`** - Вторичная кнопка (серая)
- **`.input-field`** - Стилизованное поле ввода
- **`.card`** - Карточка с тенью

---

## 📋 Основные возможности

### Аутентификация

- Регистрация нового пользователя
- Вход в систему
- Выход из системы
- Редактирование профиля

### Каталог товаров

- Просмотр всех товаров
- Фильтрация по категориям
- Поиск товаров
- Добавление в корзину

### Корзина

- Просмотр товаров в корзине
- Изменение количества товаров
- Удаление товаров
- Расчет итоговой суммы
- Очистка корзины

---

## 🔄 Потоки данных

### Redux Flow

```
Component → dispatch(action) → Reducer → Update State → Component Re-render
```

### Пример: Добавление товара в корзину

```
ProductCard → dispatch(addToCart(product)) → cartSlice reducer →
→ Update cart state → Header показывает новое количество
```

---

## 📦 Расширяемость

Архитектура проекта позволяет легко добавлять:

1. **Новые страницы** - создать файл в `pages/` и добавить роут в `App.jsx`
2. **Новые компоненты** - добавить в `components/common/` или `components/layout/`
3. **Новые slices** - создать в `store/slices/` и подключить в `store.js`
4. **API интеграцию** - создать папку `services/` или `api/` для работы с backend

---

## 🎯 Best Practices

1. **Разделение ответственности** - каждый компонент отвечает за свою задачу
2. **Переиспользование** - общие компоненты в `components/common/`
3. **Централизованное состояние** - Redux для глобального state
4. **Типизация действий** - Redux Toolkit автоматически создает action creators
5. **Иммутабельность** - Redux Toolkit использует Immer под капотом
6. **Модульность** - легко добавлять новые features

---

## 📝 Следующие шаги для развития

1. Добавить API интеграцию (axios/fetch)
2. Реализовать персистентность (redux-persist)
3. Добавить TypeScript для типобезопасности
4. Реализовать lazy loading для страниц
5. Добавить unit и integration тесты
6. Реализовать SSR/SSG (Next.js)
7. Добавить i18n для мультиязычности
8. Интегрировать платежную систему
