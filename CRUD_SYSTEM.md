# 🛒 CRUD Система управления товарами

## 📋 Обзор

Полноценная CRUD система для управления товарами с использованием **RTK Query** (Redux Toolkit Query).

### Реализованные операции:

- ✅ **Create** - Создание нового товара
- ✅ **Read** - Получение списка товаров и детальной информации
- ✅ **Update** - Обновление существующего товара
- ✅ **Delete** - Удаление товара

---

## 🏗️ Архитектура

### RTK Query API (`src/services/api.js`)

**Endpoints:**

1. **getProducts** (Query)
   - Получение всех товаров
   - Автоматическое кеширование
   - Tag: `['Product', 'LIST']`

2. **getProductById** (Query)
   - Получение товара по ID
   - Кеширование по ID
   - Tag: `['Product', id]`

3. **createProduct** (Mutation)
   - Создание нового товара
   - Инвалидация: `['Product', 'LIST']`

4. **updateProduct** (Mutation)
   - Обновление товара
   - Инвалидация: `['Product', id]`, `['Product', 'LIST']`

5. **deleteProduct** (Mutation)
   - Удаление товара
   - Инвалидация: `['Product', id]`, `['Product', 'LIST']`

---

## 📊 Структура данных

### Product Model:

```javascript
{
  id: number,              // Уникальный идентификатор
  name: string,            // Название товара
  price: number,           // Цена в рублях
  image: string,           // URL изображения
  category: string,        // Категория
  description: string,     // Описание
  stock: number,           // Количество на складе
  rating: number,          // Рейтинг (0-5)
  reviews: number          // Количество отзывов
}
```

---

## 🔄 Потоки данных

### 1. Получение списка товаров (READ)

```
Home Page → useGetProductsQuery() →
→ RTK Query Cache Check →
→ Fake API Call (800ms delay) →
→ Update Cache →
→ Return Data →
→ Render Products
```

**Состояния:**

- `isLoading: true` - Загрузка данных
- `data: Product[]` - Полученные товары
- `error: Error` - Ошибка загрузки

### 2. Получение товара по ID (READ)

```
ProductDetail Page → useGetProductByIdQuery(id) →
→ RTK Query Cache Check →
→ Fake API Call →
→ Update Cache →
→ Return Product →
→ Render Details
```

### 3. Создание товара (CREATE)

```
Admin Page → Open Modal →
→ Fill Form → Validate →
→ useCreateProductMutation() →
→ Fake API Call →
→ Add to DB →
→ Invalidate 'LIST' Tag →
→ Auto Refetch Products →
→ Close Modal
```

### 4. Обновление товара (UPDATE)

```
Admin Page → Click Edit →
→ Open Modal with Data →
→ Modify Form → Validate →
→ useUpdateProductMutation() →
→ Fake API Call →
→ Update in DB →
→ Invalidate Tags →
→ Auto Refetch →
→ Close Modal
```

### 5. Удаление товара (DELETE)

```
Admin Page → Click Delete →
→ Confirm Dialog →
→ useDeleteProductMutation() →
→ Fake API Call →
→ Remove from DB →
→ Invalidate Tags →
→ Auto Refetch →
→ Update UI
```

---

## 📁 Структура файлов

```
src/
├── services/
│   └── api.js                      # RTK Query API
├── components/
│   ├── common/
│   │   └── ProductCard.jsx         # Карточка товара
│   └── admin/
│       └── ProductFormModal.jsx    # Форма создания/редактирования
├── pages/
│   ├── Home.jsx                    # Список товаров
│   ├── ProductDetail.jsx           # Детальная страница
│   └── AdminProducts.jsx           # Управление товарами
└── store/
    └── store.js                    # Redux Store с RTK Query
```

---

## 🎨 Компоненты

### 1. Home.jsx

**Функционал:**

- ✅ Отображение списка товаров
- ✅ Поиск по названию и описанию
- ✅ Фильтрация по категориям
- ✅ Loading состояние
- ✅ Error состояние
- ✅ Пустое состояние
- ✅ Ссылка на админ-панель

**Hooks:**

```javascript
const { data: products, isLoading, error } = useGetProductsQuery();
```

### 2. ProductDetail.jsx

**Функционал:**

- ✅ Детальная информация о товаре
- ✅ Изображение товара
- ✅ Рейтинг и отзывы
- ✅ Информация о наличии
- ✅ Кнопка добавления в корзину
- ✅ Breadcrumbs навигация
- ✅ Дополнительная информация (доставка, гарантия)

**Hooks:**

```javascript
const { data: product, isLoading, error } = useGetProductByIdQuery(id);
```

### 3. AdminProducts.jsx

**Функционал:**

- ✅ Таблица всех товаров
- ✅ Кнопка создания товара
- ✅ Кнопки редактирования
- ✅ Кнопки удаления
- ✅ Отображение статуса наличия
- ✅ Рейтинг и отзывы
- ✅ Подтверждение удаления

**Hooks:**

```javascript
const { data: products, isLoading, error } = useGetProductsQuery();
const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
```

### 4. ProductFormModal.jsx

**Функционал:**

- ✅ Форма создания/редактирования
- ✅ Валидация всех полей
- ✅ Preview изображения
- ✅ Loading состояния
- ✅ Обработка ошибок
- ✅ Модальное окно

**Hooks:**

```javascript
const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
```

---

## ✅ Валидация

### Правила валидации формы:

**Название:**

- Обязательно
- Минимум 3 символа
- Максимум 100 символов

**Цена:**

- Обязательно
- Только числа

**Изображение:**

- Обязательно
- Валидный URL (http:// или https://)

**Категория:**

- Обязательно
- Выбор из списка

**Описание:**

- Обязательно
- Минимум 10 символов
- Максимум 500 символов

**Количество:**

- Обязательно
- Только числа

---

## 🎯 UI/UX Особенности

### Loading состояния:

**Home Page:**

```jsx
<div className="flex items-center justify-center min-h-[60vh]">
  <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
  <p>Загрузка товаров...</p>
</div>
```

**ProductDetail:**

- Полноэкранный спиннер
- Текст "Загрузка товара..."

**Admin Table:**

- Спиннер в центре
- Disabled кнопки во время операций

### Error состояния:

**Визуальное оформление:**

- Красная иконка ошибки
- Заголовок ошибки
- Описание проблемы
- Кнопка "Попробовать снова"

### Success состояния:

**После операций:**

- Alert с сообщением об успехе
- Автоматическое закрытие модального окна
- Автоматическое обновление списка

---

## 🔧 RTK Query Features

### 1. Автоматическое кеширование

```javascript
// Первый запрос - загрузка с сервера
useGetProductsQuery(); // Loading...

// Повторный запрос - из кеша
useGetProductsQuery(); // Instant!
```

### 2. Автоматическая инвалидация

```javascript
// После создания товара
createProduct(newProduct);
// → Автоматически инвалидирует 'LIST' tag
// → Автоматически перезагружает список товаров
```

### 3. Оптимистичные обновления

RTK Query автоматически обновляет UI после мутаций.

### 4. Polling (опционально)

```javascript
useGetProductsQuery(undefined, {
  pollingInterval: 30000, // Обновление каждые 30 секунд
});
```

### 5. Refetch on Focus

```javascript
useGetProductsQuery(undefined, {
  refetchOnFocus: true, // Обновление при возврате на вкладку
});
```

---

## 🧪 Тестирование

### Сценарии для тестирования:

#### 1. Просмотр товаров (READ)

- ✅ Загрузка списка товаров
- ✅ Поиск товаров
- ✅ Фильтрация по категориям
- ✅ Переход на детальную страницу
- ✅ Loading состояние
- ✅ Error состояние

#### 2. Детальная страница (READ)

- ✅ Загрузка товара по ID
- ✅ Отображение всей информации
- ✅ Добавление в корзину
- ✅ Breadcrumbs навигация
- ✅ 404 для несуществующего товара

#### 3. Создание товара (CREATE)

- ✅ Открытие модального окна
- ✅ Валидация всех полей
- ✅ Preview изображения
- ✅ Успешное создание
- ✅ Обработка ошибок
- ✅ Автообновление списка

#### 4. Редактирование товара (UPDATE)

- ✅ Открытие формы с данными
- ✅ Изменение полей
- ✅ Валидация
- ✅ Успешное обновление
- ✅ Автообновление списка

#### 5. Удаление товара (DELETE)

- ✅ Подтверждение удаления
- ✅ Успешное удаление
- ✅ Обработка ошибок
- ✅ Автообновление списка

---

## 📈 Производительность

### Оптимизации:

1. **Кеширование:**
   - RTK Query кеширует все запросы
   - Повторные запросы мгновенные

2. **Автоматическая инвалидация:**
   - Только необходимые запросы перезагружаются
   - Минимум сетевых запросов

3. **Нормализация данных:**
   - RTK Query автоматически нормализует данные
   - Эффективное обновление UI

4. **Debouncing поиска:**
   - Можно добавить debounce для поиска
   - Уменьшение количества ре-рендеров

---

## 🚀 Использование

### Получение товаров:

```javascript
import { useGetProductsQuery } from "../services/api";

function ProductList() {
  const { data: products, isLoading, error } = useGetProductsQuery();

  if (isLoading) return <Loading />;
  if (error) return <Error message={error.data} />;

  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### Создание товара:

```javascript
import { useCreateProductMutation } from "../services/api";

function CreateProduct() {
  const [createProduct, { isLoading }] = useCreateProductMutation();

  const handleSubmit = async (productData) => {
    try {
      await createProduct(productData).unwrap();
      alert("Товар создан!");
    } catch (error) {
      alert("Ошибка: " + error.data);
    }
  };

  return <ProductForm onSubmit={handleSubmit} isLoading={isLoading} />;
}
```

### Обновление товара:

```javascript
import { useUpdateProductMutation } from "../services/api";

function EditProduct({ product }) {
  const [updateProduct, { isLoading }] = useUpdateProductMutation();

  const handleSubmit = async (updates) => {
    try {
      await updateProduct({ id: product.id, ...updates }).unwrap();
      alert("Товар обновлен!");
    } catch (error) {
      alert("Ошибка: " + error.data);
    }
  };

  return (
    <ProductForm
      product={product}
      onSubmit={handleSubmit}
      isLoading={isLoading}
    />
  );
}
```

### Удаление товара:

```javascript
import { useDeleteProductMutation } from "../services/api";

function DeleteButton({ productId }) {
  const [deleteProduct, { isLoading }] = useDeleteProductMutation();

  const handleDelete = async () => {
    if (confirm("Удалить товар?")) {
      try {
        await deleteProduct(productId).unwrap();
        alert("Товар удален!");
      } catch (error) {
        alert("Ошибка: " + error.data);
      }
    }
  };

  return (
    <button onClick={handleDelete} disabled={isLoading}>
      Удалить
    </button>
  );
}
```

---

## 🔐 Fake API

### Текущая реализация:

**База данных:**

- In-memory массив `productsDB`
- Сохраняется только в рамках сессии
- Сбрасывается при перезагрузке

**Задержка:**

- 800ms для имитации сетевых запросов
- Реалистичное поведение loading состояний

**Генерация ID:**

```javascript
id: Math.max(...productsDB.map((p) => p.id), 0) + 1;
```

### Для Production:

Замените fake API на реальный backend:

```javascript
export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.yourshop.com",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => "/products",
      providesTags: ["Product", "LIST"],
    }),
    // ... остальные endpoints
  }),
});
```

---

## 📚 Роуты

```
/                       → Home (список товаров)
/products/:id           → ProductDetail (детальная страница)
/admin/products         → AdminProducts (управление)
```

---

## ✨ Итог

### Реализовано:

✅ **CRUD операции:**

- Create - Создание товара
- Read - Список и детальная страница
- Update - Редактирование товара
- Delete - Удаление товара

✅ **RTK Query:**

- Автоматическое кеширование
- Автоматическая инвалидация
- Loading/Error состояния
- Оптимистичные обновления

✅ **UI/UX:**

- Loading спиннеры
- Error обработка
- Валидация форм
- Модальные окна
- Подтверждения действий

✅ **Дополнительно:**

- Поиск товаров
- Фильтрация по категориям
- Детальная страница
- Админ-панель
- Preview изображений

---

**CRUD система готова к использованию! 🎉**

**URL:** http://localhost:5176  
**Админ-панель:** http://localhost:5176/admin/products
