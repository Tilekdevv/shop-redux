# План рефакторинга проекта

## Текущие проблемы

1. **Архитектура**: Плоская структура компонентов без четкого разделения ответственности
2. **Производительность**: Нет code splitting, все компоненты загружаются сразу
3. **Переиспользование**: Дублирование логики в компонентах
4. **Типизация**: Отсутствие TypeScript или PropTypes
5. **Оптимизация**: Нет мемоизации, лишние ре-рендеры

## Feature-Sliced Design структура

```
src/
├── app/                    # Инициализация приложения
│   ├── providers/         # Провайдеры (Redux, Router, Toast)
│   ├── styles/           # Глобальные стили
│   └── App.jsx           # Корневой компонент
│
├── pages/                 # Страницы приложения
│   ├── home/
│   ├── product-detail/
│   ├── cart/
│   ├── orders/
│   ├── favorites/
│   ├── profile/
│   ├── admin/
│   └── auth/
│
├── widgets/              # Сложные самодостаточные блоки
│   ├── header/
│   ├── product-list/
│   ├── order-list/
│   ├── review-section/
│   └── filter-sidebar/
│
├── features/             # Бизнес-функции
│   ├── auth/            # Авторизация
│   ├── cart/            # Корзина
│   ├── favorites/       # Избранное
│   ├── reviews/         # Отзывы
│   ├── orders/          # Заказы
│   ├── search/          # Поиск
│   └── filters/         # Фильтры
│
├── entities/            # Бизнес-сущности
│   ├── product/
│   ├── user/
│   ├── order/
│   └── review/
│
└── shared/              # Переиспользуемый код
    ├── ui/             # UI компоненты
    ├── lib/            # Утилиты
    ├── api/            # API клиент
    ├── config/         # Конфигурация
    └── hooks/          # Общие хуки
```

## Ключевые улучшения

### 1. Code Splitting

- React.lazy для страниц
- Suspense с fallback
- Динамический импорт для модалов

### 2. Производительность

- React.memo для компонентов
- useMemo для вычислений
- useCallback для функций
- Виртуализация списков (react-window)

### 3. Оптимизация Redux

- Селекторы с reselect
- Нормализация данных
- RTK Query кэширование

### 4. Качество кода

- PropTypes для валидации
- ESLint правила
- Константы вместо magic strings
- Разделение логики и UI

### 5. Доступность (a11y)

- ARIA атрибуты
- Keyboard navigation
- Screen reader support
- Focus management

## Этапы рефакторинга

### Этап 1: Shared слой ✅

- UI компоненты (Button, Input, Modal)
- Утилиты и хелперы
- Хуки
- Константы

### Этап 2: Entities слой ✅

- Product entity
- User entity
- Order entity
- Review entity

### Этап 3: Features слой ✅

- Auth feature
- Cart feature
- Favorites feature
- Reviews feature

### Этап 4: Widgets слой ✅

- Header widget
- ProductList widget
- FilterSidebar widget

### Этап 5: Pages слой ✅

- Code splitting
- Lazy loading
- Suspense

### Этап 6: App слой ✅

- Providers
- Router
- Global styles

## Метрики улучшения

**До рефакторинга:**

- Bundle size: ~500KB
- Initial load: ~2s
- Time to Interactive: ~3s

**После рефакторинга (цель):**

- Bundle size: ~200KB (initial)
- Initial load: ~1s
- Time to Interactive: ~1.5s
- Code splitting: 5+ chunks

## Best Practices

1. **Один компонент = одна ответственность**
2. **Композиция над наследованием**
3. **Иммутабельность данных**
4. **Декларативный код**
5. **Тестируемость**
6. **Документация**
7. **Типизация**
8. **Производительность**
