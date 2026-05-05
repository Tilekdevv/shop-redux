# Функциональность поиска товаров

## Обзор

Реализована функциональность поиска товаров с использованием Redux Toolkit для управления состоянием и debounce для оптимизации производительности.

## Архитектура

### Redux Store

**searchSlice.js** - управление состоянием поиска:

- `searchQuery` - текущий поисковый запрос
- `setSearchQuery` - установка поискового запроса
- `clearSearchQuery` - очистка поискового запроса

### Компоненты

#### Header.jsx

- **Поисковый input** в шапке сайта (desktop и mobile версии)
- **Debounce 300ms** - задержка перед обновлением Redux store
- **Автоматическая навигация** - при вводе текста перенаправляет на главную страницу
- **Кнопка очистки** - появляется при наличии текста в поле поиска
- **Синхронизация** - локальное состояние синхронизируется с Redux

#### Home.jsx

- **Фильтрация товаров** по поисковому запросу из Redux store
- **Поиск по названию и описанию** товара
- **Комбинированная фильтрация** - поиск + категории
- **Сообщение "Ничего не найдено"** при отсутствии результатов

## Особенности реализации

### Debounce механизм

```javascript
const handleSearchChange = (e) => {
  const value = e.target.value;
  setLocalSearchQuery(value);

  if (debounceTimerRef.current) {
    clearTimeout(debounceTimerRef.current);
  }

  debounceTimerRef.current = setTimeout(() => {
    dispatch(setSearchQuery(value));
    if (location.pathname !== "/") {
      navigate("/");
    }
  }, 300);
};
```

### Фильтрация товаров

```javascript
const filteredProducts = products.filter((product) => {
  const matchesSearch =
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase());
  const matchesCategory =
    selectedCategory === "all" || product.category === selectedCategory;
  return matchesSearch && matchesCategory;
});
```

## UI/UX

### Desktop версия

- Поисковое поле в центре Header между логотипом и навигацией
- Максимальная ширина 28rem (max-w-md)
- Иконка поиска слева
- Кнопка очистки справа (при наличии текста)

### Mobile версия

- Поисковое поле в выдвижном меню
- Полная ширина контейнера
- Те же элементы управления что и в desktop версии

### Состояния

1. **Пустой поиск** - показываются все товары (с учетом категории)
2. **Активный поиск** - фильтрация в реальном времени
3. **Нет результатов** - сообщение "Ничего не найдено" с кнопкой сброса фильтров

## Производительность

- **Debounce 300ms** - снижает количество обновлений Redux store
- **Локальное состояние** - мгновенный отклик UI без задержек
- **Мемоизация** - фильтрация происходит только при изменении данных

## Интеграция

### Store configuration

```javascript
import searchReducer from "./slices/searchSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    search: searchReducer, // Добавлен search reducer
    [productsApi.reducerPath]: productsApi.reducer,
  },
  // ...
});
```

### Использование в компонентах

```javascript
import { useSelector, useDispatch } from "react-redux";
import { setSearchQuery } from "../../store/slices/searchSlice";

const { searchQuery } = useSelector((state) => state.search);
const dispatch = useDispatch();

// Обновление поискового запроса
dispatch(setSearchQuery(value));
```

## Будущие улучшения

1. **История поиска** - сохранение последних запросов
2. **Автодополнение** - подсказки при вводе
3. **Поиск по категориям** - фильтрация результатов по типу
4. **Сортировка результатов** - по релевантности, цене, названию
5. **Подсветка совпадений** - выделение найденного текста в результатах
