/**
 * Форматирование цены в рублях
 * @param {number} price - Цена
 * @returns {string} Отформатированная цена
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 0,
  }).format(price);
};

/**
 * Форматирование даты
 * @param {string|Date} date - Дата
 * @param {object} options - Опции форматирования
 * @returns {string} Отформатированная дата
 */
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  };

  return new Date(date).toLocaleDateString("ru-RU", defaultOptions);
};

/**
 * Форматирование относительной даты
 * @param {string|Date} date - Дата
 * @returns {string} Относительная дата
 */
export const formatRelativeDate = (date) => {
  const now = new Date();
  const targetDate = new Date(date);
  const diffInMs = now - targetDate;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return "Сегодня";
  if (diffInDays === 1) return "Вчера";
  if (diffInDays < 7) {
    return `${diffInDays} ${getDayWord(diffInDays)} назад`;
  }

  return formatDate(date);
};

/**
 * Получение правильного склонения слова "день"
 * @param {number} days - Количество дней
 * @returns {string} Склонение
 */
const getDayWord = (days) => {
  if (days === 1) return "день";
  if (days < 5) return "дня";
  return "дней";
};

/**
 * Debounce функция
 * @param {Function} func - Функция для debounce
 * @param {number} delay - Задержка в мс
 * @returns {Function} Debounced функция
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Throttle функция
 * @param {Function} func - Функция для throttle
 * @param {number} limit - Лимит в мс
 * @returns {Function} Throttled функция
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Генерация уникального ID
 * @returns {string} Уникальный ID
 */
export const generateId = () => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Обрезка текста с многоточием
 * @param {string} text - Текст
 * @param {number} maxLength - Максимальная длина
 * @returns {string} Обрезанный текст
 */
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
};

/**
 * Проверка валидности email
 * @param {string} email - Email
 * @returns {boolean} Валидность
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Проверка валидности URL
 * @param {string} url - URL
 * @returns {boolean} Валидность
 */
export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Глубокое клонирование объекта
 * @param {*} obj - Объект для клонирования
 * @returns {*} Клонированный объект
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Группировка массива по ключу
 * @param {Array} array - Массив
 * @param {string} key - Ключ для группировки
 * @returns {Object} Сгруппированный объект
 */
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
};

/**
 * Задержка выполнения
 * @param {number} ms - Миллисекунды
 * @returns {Promise} Promise
 */
export const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Безопасное получение значения из объекта
 * @param {Object} obj - Объект
 * @param {string} path - Путь (например, 'user.profile.name')
 * @param {*} defaultValue - Значение по умолчанию
 * @returns {*} Значение
 */
export const get = (obj, path, defaultValue = undefined) => {
  const keys = path.split(".");
  let result = obj;

  for (const key of keys) {
    if (result?.[key] === undefined) {
      return defaultValue;
    }
    result = result[key];
  }

  return result;
};

/**
 * Классы CSS с условиями
 * @param  {...any} classes - Классы
 * @returns {string} Строка классов
 */
export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ").trim();
};

/**
 * Проверка на мобильное устройство
 * @returns {boolean} Мобильное устройство
 */
export const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );
};

/**
 * Копирование в буфер обмена
 * @param {string} text - Текст для копирования
 * @returns {Promise<boolean>} Успешность операции
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

/**
 * Скачивание файла
 * @param {string} url - URL файла
 * @param {string} filename - Имя файла
 */
export const downloadFile = (url, filename) => {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
