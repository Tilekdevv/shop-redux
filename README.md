# 🛍️ ShopApp - Modern E-commerce Application

Современное e-commerce приложение на React + Redux Toolkit с полным функционалом интернет-магазина.

## 🚀 Возможности

### Для пользователей

- 🔍 **Поиск и фильтрация** - мгновенный поиск товаров с debounce, фильтры по категориям и цене
- 🛒 **Корзина** - добавление товаров, изменение количества, расчет итоговой суммы
- ❤️ **Избранное** - сохранение понравившихся товаров
- ⭐ **Отзывы** - система рейтингов и отзывов с валидацией
- 📦 **Заказы** - оформление и отслеживание заказов
- 👤 **Профиль** - управление личными данными

### Для администраторов

- ✏️ **CRUD товаров** - полное управление каталогом
- 🔐 **Role-based access** - защита админ-панели
- 📊 **Поиск и фильтрация** - быстрый доступ к товарам
- 📈 **Статистика** - количество товаров по категориям

## 🛠️ Технологии

### Frontend

- **React 18** - UI библиотека
- **Redux Toolkit** - управление состоянием
- **RTK Query** - работа с API
- **React Router v6** - маршрутизация
- **Tailwind CSS** - стилизация

### Оптимизация

- **Code Splitting** - React.lazy для страниц
- **Memoization** - createSelector для селекторов
- **Debounce/Throttle** - оптимизация поиска
- **LocalStorage** - кэширование данных

### Архитектура

- **Feature-Sliced Design** - масштабируемая архитектура
- **Custom Hooks** - переиспользуемая логика
- **Constants** - централизованная конфигурация
- **Utils** - библиотека утилит

## 📦 Установка

```bash
# Клонировать репозиторий
git clone https://github.com/Tilekdevv/shop-redux.git

# Перейти в директорию
cd shop-redux/shop-app

# Установить зависимости
npm install

# Запустить dev сервер
npm run dev
```

## 🔑 Учетные данные

### Администратор

- **Email:** admin@shop.com
- **Пароль:** любой

### Обычный пользователь

- **Email:** любой (кроме admin@shop.com)
- **Пароль:** любой

## 📁 Структура проекта

```
shop-app/
├── src/
│   ├── components/        # React компоненты
│   │   ├── admin/        # Админ компоненты
│   │   ├── auth/         # Авторизация
│   │   ├── common/       # Общие компоненты
│   │   ├── layout/       # Лейаут
│   │   ├── orders/       # Заказы
│   │   └── reviews/      # Отзывы
│   ├── pages/            # Страницы
│   ├── services/         # API сервисы
│   ├── store/            # Redux store
│   │   └── slices/       # Redux slices
│   ├── hooks/            # Custom hooks
│   ├── shared/           # Общий код
│   │   ├── config/       # Конфигурация
│   │   └── lib/          # Утилиты
│   └── App.jsx           # Корневой компонент
├── public/               # Статические файлы
└── docs/                 # Документация
```

## 🎨 Основные функции

### Поиск и фильтрация

- Мгновенный поиск с debounce 300ms
- Фильтры по категориям
- Фильтры по цене (min/max)
- Комбинирование фильтров

### Корзина

- Добавление/удаление товаров
- Изменение количества
- Автоматический расчет суммы
- Сохранение в localStorage

### Избранное

- Добавление/удаление товаров
- Отдельная страница избранного
- Сохранение в localStorage
- Синхронизация между страницами

### Отзывы

- Рейтинг 1-5 звезд
- Текстовый отзыв
- Валидация формы
- Средний рейтинг товара
- Распределение по звездам

### Заказы

- Оформление заказа
- Статусы (processing, shipped, delivered, cancelled)
- История заказов
- Отмена заказа
- Фильтрация по статусу

### Админ-панель

- CRUD операции с товарами
- Поиск по товарам
- Фильтрация по категориям
- Валидация форм
- Toast уведомления

## 🚀 Скрипты

```bash
# Разработка
npm run dev

# Сборка
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## 📚 Документация

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Архитектура приложения
- [AUTH_SYSTEM.md](./AUTH_SYSTEM.md) - Система авторизации
- [CRUD_SYSTEM.md](./CRUD_SYSTEM.md) - CRUD операции
- [SEARCH_FEATURE.md](./SEARCH_FEATURE.md) - Функциональность поиска
- [FILTER_FEATURE.md](./FILTER_FEATURE.md) - Система фильтрации
- [REVIEWS_FEATURE.md](./REVIEWS_FEATURE.md) - Система отзывов
- [ORDERS_FEATURE.md](./ORDERS_FEATURE.md) - Система заказов
- [REFACTORING_PLAN.md](./REFACTORING_PLAN.md) - План рефакторинга
- [OPTIMIZATION_GUIDE.md](./OPTIMIZATION_GUIDE.md) - Руководство по оптимизации
- [SENIOR_REVIEW.md](./SENIOR_REVIEW.md) - Code review

## 🎯 Roadmap

### v1.0 (Текущая версия) ✅

- [x] Базовый функционал магазина
- [x] Авторизация с ролями
- [x] CRUD товаров
- [x] Корзина и избранное
- [x] Система отзывов
- [x] Управление заказами
- [x] Поиск и фильтрация

### v1.1 (В разработке)

- [ ] TypeScript миграция
- [ ] Unit тесты
- [ ] Error Boundaries
- [ ] Performance оптимизация
- [ ] Accessibility улучшения

### v2.0 (Планируется)

- [ ] Backend интеграция
- [ ] Реальные платежи
- [ ] Email уведомления
- [ ] Продвинутая аналитика
- [ ] Мультиязычность
- [ ] PWA поддержка

## 🤝 Вклад в проект

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 Лицензия

MIT License - see the [LICENSE](LICENSE) file for details

## 👨‍💻 Автор

**Tilek**

- GitHub: [@Tilekdevv](https://github.com/Tilekdevv)
- Repository: [shop-redux](https://github.com/Tilekdevv/shop-redux)

## 🙏 Благодарности

- React Team за отличную библиотеку
- Redux Team за Redux Toolkit
- Tailwind CSS за utility-first CSS
- Vite за быструю сборку

---

⭐ Если проект понравился, поставьте звезду на GitHub!
