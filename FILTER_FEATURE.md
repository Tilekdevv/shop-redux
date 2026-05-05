# Функциональность фильтрации товаров

## Обзор

Реализована комплексная система фильтрации товаров с использованием Redux Toolkit для управления состоянием. Фильтры работают в комбинации с поиском для максимально точного подбора товаров.

## Архитектура

### Redux Store

**filterSlice.js** - управление состоянием фильтров:

- `selectedCategory` - выбранная категория (по умолчанию "all")
- `priceRange` - текущий диапазон цен (локальное состояние для input)
- `appliedPriceRange` - примененный диапазон цен (используется для фильтрации)

**Actions:**

- `setCategory(category)` - установка категории
- `setPriceRange({ min, max })` - установка диапазона цен
- `applyPriceRange()` - применение диапазона цен
- `resetFilters()` - сброс всех фильтров к начальным значениям

### Компоненты

#### FilterSidebar.jsx

Основной компонент фильтрации с адаптивным дизайном:

**Desktop версия:**

- Sticky sidebar слева от товаров
- Ширина 320px (w-80)
- Всегда видимый

**Mobile версия:**

- Выдвижная панель слева
- Полноэкранный overlay
- Открывается кнопкой "Фильтры"

**Функциональность:**

- Фильтр по категориям (кнопки с визуальной индикацией)
- Фильтр по цене (min/max inputs)
- Кнопка "Применить" для цены
- Кнопка "Сброс фильтров" (появляется при активных фильтрах)
- Отображение активных фильтров
- Текущий примененный диапазон цен

#### Home.jsx

Интеграция фильтров с главной страницей:

- Комбинированная фильтрация (поиск + категория + цена)
- Кнопка открытия фильтров на mobile
- Счетчик найденных товаров
- Адаптивная сетка товаров (3 колонки на desktop)

## Логика фильтрации

### Комбинированная фильтрация

```javascript
const filteredProducts = products.filter((product) => {
  // 1. Поиск по названию и описанию
  const matchesSearch =
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase());

  // 2. Фильтр по категории
  const matchesCategory =
    selectedCategory === "all" || product.category === selectedCategory;

  // 3. Фильтр по цене
  const matchesPrice =
    product.price >= appliedPriceRange.min &&
    product.price <= appliedPriceRange.max;

  // Все условия должны быть выполнены
  return matchesSearch && matchesCategory && matchesPrice;
});
```

### Двухэтапное применение цены

Для лучшего UX используется двухэтапный подход:

1. **Локальное состояние** - пользователь вводит значения
2. **Применение** - нажатие кнопки "Применить" обновляет Redux store

Это предотвращает лишние перерисовки при вводе каждой цифры.

## UI/UX особенности

### Визуальные индикаторы

- **Активная категория** - градиентный фон, белый текст, галочка
- **Неактивная категория** - серый фон, hover эффект
- **Активные фильтры** - badges с текущими значениями
- **Кнопка сброса** - появляется только при активных фильтрах

### Анимации

- Плавное появление sidebar на mobile (transform + transition)
- Fade-in для overlay
- Scale-in для кнопки сброса и текущего диапазона
- Hover эффекты для всех интерактивных элементов

### Адаптивность

```css
/* Desktop (lg+) */
- Sticky sidebar слева
- 3 колонки товаров
- Кнопка фильтров скрыта

/* Mobile (< lg) */
- Выдвижная панель
- 1-2 колонки товаров
- Кнопка фильтров видима
```

## Интеграция с Redux

### Store configuration

```javascript
import filterReducer from "./slices/filterSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    search: searchReducer,
    filter: filterReducer, // Добавлен filter reducer
    [productsApi.reducerPath]: productsApi.reducer,
  },
});
```

### Использование в компонентах

```javascript
import { useSelector, useDispatch } from "react-redux";
import {
  setCategory,
  setPriceRange,
  applyPriceRange,
  resetFilters,
} from "../../store/slices/filterSlice";

// Получение состояния
const { selectedCategory, priceRange, appliedPriceRange } = useSelector(
  (state) => state.filter,
);

// Обновление фильтров
dispatch(setCategory("Электроника"));
dispatch(setPriceRange({ min: 10000, max: 50000 }));
dispatch(applyPriceRange());
dispatch(resetFilters());
```

## Производительность

### Оптимизации

1. **Локальное состояние для inputs** - предотвращает лишние обновления Redux
2. **Применение по кнопке** - фильтрация происходит только при явном действии
3. **Мемоизация категорий** - вычисляется один раз при загрузке товаров
4. **Условный рендеринг** - кнопка сброса появляется только при необходимости

### Масштабируемость

- Легко добавить новые типы фильтров (бренд, рейтинг, наличие)
- Централизованное управление состоянием
- Переиспользуемый компонент FilterSidebar

## Примеры использования

### Фильтрация по категории

```javascript
dispatch(setCategory("Электроника"));
// Показываются только товары категории "Электроника"
```

### Фильтрация по цене

```javascript
dispatch(setPriceRange({ min: 20000, max: 100000 }));
dispatch(applyPriceRange());
// Показываются товары от 20,000₽ до 100,000₽
```

### Комбинированная фильтрация

```javascript
// Поиск "Samsung" + категория "Электроника" + цена 50,000-100,000₽
dispatch(setSearchQuery("Samsung"));
dispatch(setCategory("Электроника"));
dispatch(setPriceRange({ min: 50000, max: 100000 }));
dispatch(applyPriceRange());
```

### Сброс фильтров

```javascript
dispatch(resetFilters());
// Все фильтры возвращаются к начальным значениям
```

## Будущие улучшения

1. **Дополнительные фильтры:**
   - Бренд/производитель
   - Рейтинг товара
   - Наличие на складе
   - Скидки/акции

2. **Сортировка:**
   - По цене (возрастание/убывание)
   - По популярности
   - По новизне
   - По рейтингу

3. **Сохранение состояния:**
   - LocalStorage для сохранения фильтров между сессиями
   - URL параметры для шаринга отфильтрованных результатов

4. **Расширенные возможности:**
   - Диапазон цен с range slider
   - Множественный выбор категорий
   - Предустановленные наборы фильтров
   - История применения фильтров

5. **Аналитика:**
   - Отслеживание популярных фильтров
   - Рекомендации на основе фильтров
   - A/B тестирование UI фильтров
