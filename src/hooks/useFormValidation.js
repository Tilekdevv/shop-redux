import { useState } from "react";

const useFormValidation = (initialValues, validationRules) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (fieldName, value) => {
    const rules = validationRules[fieldName];
    if (!rules) return "";

    for (const rule of rules) {
      const error = rule(value, values);
      if (error) return error;
    }

    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Валидация при изменении (если поле уже было touched)
    if (touched[name]) {
      const error = validate(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Валидация при потере фокуса
    const error = validate(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateAll = () => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach((fieldName) => {
      const error = validate(fieldName, values[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched(
      Object.keys(validationRules).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {}),
    );

    return isValid;
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
    setValues,
  };
};

// Готовые правила валидации
export const validationRules = {
  required: (fieldName) => (value) => {
    return !value || value.trim() === ""
      ? `${fieldName} обязательно для заполнения`
      : "";
  },

  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return value && !emailRegex.test(value) ? "Введите корректный email" : "";
  },

  minLength: (min) => (value) => {
    return value && value.length < min ? `Минимум ${min} символов` : "";
  },

  maxLength: (max) => (value) => {
    return value && value.length > max ? `Максимум ${max} символов` : "";
  },

  match: (fieldName, compareValue) => (value) => {
    return value !== compareValue ? `${fieldName} не совпадают` : "";
  },

  pattern: (regex, message) => (value) => {
    return value && !regex.test(value) ? message : "";
  },
};

export default useFormValidation;
