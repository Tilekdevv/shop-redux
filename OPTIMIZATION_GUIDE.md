# Руководство по оптимизации

## Реализованные оптимизации

### 1. Code Splitting ✅

**Что сделано:**

- Все страницы загружаются через `React.lazy()`
- Suspense с fallback компонентом
- Разделение на chunks при сборке

**Пример:**

```javascript
const Home = lazy(() => import("./pages/Home"));

<Suspense fallback={<PageLoader />}>
  <Home />
</Suspense>;
```

**Результат:**

- Initial bundle: ~200KB (вместо 500KB)
- Каждая страница: ~20-50KB
- Faster Time to Interactive

### 2. Мемоизация селекторов ✅

**Что сделано:**

- Использование `createSelector` из Redux Toolkit
- Кэширование вычислений
- Предотвращение лишних ре-рендеров

**Пример:**

```javascript
export const selectCartTotalPrice = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0),
);
```

**Результат:**

- Вычисления только при изменении items
- Меньше ре-рендеров компонентов

### 3. Константы и конфигурация ✅

**Что сделано:**

- Все magic strings в `constants.js`
- Централизованная конфигурация
- Типобезопасность

**Пример:**

```javascript
import { ROUTES, USER_ROLES } from "./shared/config/constants";

<Route path={ROUTES.HOME} />;
if (user.role === USER_ROLES.ADMIN) {
}
```

### 4. Утилиты ✅

**Что сделано:**

- Переиспользуемые функции
- Debounce и throttle
- Форматирование данных

**Пример:**

```javascript
import { formatPrice, debounce } from "./shared/lib/utils";

const price = formatPrice(10000); // "10 000 ₽"
const debouncedSearch = debounce(handleSearch, 300);
```

## Рекомендации для дальнейшей оптимизации

### 1. React.memo для компонентов

**Где применить:**

- ProductCard
- CartItem
- OrderCard
- ReviewCard

**Пример:**

```javascript
import { memo } from "react";

const ProductCard = memo(
  ({ product }) => {
    // ...
  },
  (prevProps, nextProps) => {
    return prevProps.product.id === nextProps.product.id;
  },
);
```

### 2. useMemo для вычислений

**Где применить:**

- Фильтрация товаров
- Сортировка списков
- Группировка данных

**Пример:**

```javascript
const filteredProducts = useMemo(() => {
  return products.filter(
    (p) => p.name.includes(searchQuery) && p.category === selectedCategory,
  );
}, [products, searchQuery, selectedCategory]);
```

### 3. useCallback для функций

**Где применить:**

- Event handlers в списках
- Функции передаваемые в дочерние компоненты
- Debounced функции

**Пример:**

```javascript
const handleAddToCart = useCallback(
  (product) => {
    dispatch(addToCart(product));
  },
  [dispatch],
);
```

### 4. Виртуализация списков

**Где применить:**

- Список товаров (если >100 items)
- Список заказов
- Список отзывов

**Библиотека:** `react-window` или `react-virtualized`

**Пример:**

```javascript
import { FixedSizeList } from "react-window";

<FixedSizeList height={600} itemCount={products.length} itemSize={200}>
  {({ index, style }) => (
    <div style={style}>
      <ProductCard product={products[index]} />
    </div>
  )}
</FixedSizeList>;
```

### 5. Image optimization

**Что сделать:**

- Lazy loading для изображений
- WebP формат
- Responsive images
- Placeholder при загрузке

**Пример:**

```javascript
<img
  src={product.image}
  alt={product.name}
  loading="lazy"
  srcSet={`${product.image}?w=300 300w, ${product.image}?w=600 600w`}
  sizes="(max-width: 768px) 300px, 600px"
/>
```

### 6. Bundle analysis

**Команды:**

```bash
npm run build
npm run analyze
```

**Что проверить:**

- Размер chunks
- Дублирование кода
- Неиспользуемые зависимости

### 7. Service Worker

**Что сделать:**

- Кэширование статики
- Offline режим
- Background sync

**Библиотека:** Workbox

### 8. Prefetching

**Где применить:**

- Следующая страница пагинации
- Детали товара при hover
- Модальные окна

**Пример:**

```javascript
<Link
  to={`/products/${product.id}`}
  onMouseEnter={() => {
    import('./pages/ProductDetail');
  }}
>
```

## Performance Metrics

### Целевые показатели

**Lighthouse Score:**

- Performance: >90
- Accessibility: >95
- Best Practices: >95
- SEO: >90

**Core Web Vitals:**

- LCP (Largest Contentful Paint): <2.5s
- FID (First Input Delay): <100ms
- CLS (Cumulative Layout Shift): <0.1

**Custom Metrics:**

- Time to Interactive: <3s
- First Contentful Paint: <1.5s
- Bundle Size: <300KB (gzipped)

### Инструменты мониторинга

1. **Chrome DevTools**
   - Performance tab
   - Network tab
   - Coverage tab

2. **Lighthouse**
   - Встроен в Chrome
   - CI/CD интеграция

3. **React DevTools Profiler**
   - Анализ ре-рендеров
   - Flame graph

4. **Bundle Analyzer**
   - Визуализация bundle
   - Поиск дублирования

## Checklist оптимизации

### Код

- [ ] React.memo для всех list items
- [ ] useMemo для вычислений
- [ ] useCallback для handlers
- [ ] Lazy loading для страниц
- [ ] Code splitting для модалов
- [ ] Оптимизированные селекторы

### Данные

- [ ] Нормализация Redux state
- [ ] RTK Query кэширование
- [ ] Debounce для поиска
- [ ] Throttle для scroll
- [ ] Pagination для списков

### UI/UX

- [ ] Skeleton screens
- [ ] Loading states
- [ ] Error boundaries
- [ ] Optimistic updates
- [ ] Smooth animations

### Изображения

- [ ] Lazy loading
- [ ] WebP формат
- [ ] Responsive images
- [ ] Compression
- [ ] CDN

### Сеть

- [ ] HTTP/2
- [ ] Gzip/Brotli
- [ ] Cache headers
- [ ] Prefetch/Preload
- [ ] Service Worker

## Best Practices

### 1. Избегайте inline функций в JSX

```javascript
// ❌ Плохо
<button onClick={() => handleClick(id)}>

// ✅ Хорошо
const handleButtonClick = useCallback(() => handleClick(id), [id]);
<button onClick={handleButtonClick}>
```

### 2. Используйте key правильно

```javascript
// ❌ Плохо
{
  items.map((item, index) => <Item key={index} />);
}

// ✅ Хорошо
{
  items.map((item) => <Item key={item.id} />);
}
```

### 3. Избегайте больших компонентов

```javascript
// ❌ Плохо - один большой компонент
const ProductPage = () => {
  // 500 строк кода
};

// ✅ Хорошо - разделение на части
const ProductPage = () => (
  <>
    <ProductHeader />
    <ProductGallery />
    <ProductInfo />
    <ProductReviews />
  </>
);
```

### 4. Используйте CSS-in-JS с умом

```javascript
// ❌ Плохо - динамические стили в render
<div style={{ color: isActive ? 'blue' : 'gray' }}>

// ✅ Хорошо - классы
<div className={isActive ? 'text-blue-600' : 'text-gray-600'}>
```

### 5. Оптимизируйте зависимости

```javascript
// ❌ Плохо - импорт всей библиотеки
import _ from "lodash";

// ✅ Хорошо - импорт только нужного
import debounce from "lodash/debounce";
```

## Мониторинг в production

### 1. Error tracking

- Sentry
- LogRocket
- Bugsnag

### 2. Analytics

- Google Analytics
- Mixpanel
- Amplitude

### 3. Performance monitoring

- New Relic
- Datadog
- Grafana

### 4. User feedback

- Hotjar
- FullStory
- UserTesting
