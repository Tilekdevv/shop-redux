import { useEffect } from "react";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from "../../services/api";
import { useToast } from "../common/ToastContainer";
import useFormValidation, {
  validationRules,
} from "../../hooks/useFormValidation";

const ProductFormModal = ({ product, onClose }) => {
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const toast = useToast();

  const isEditing = !!product;
  const isLoading = isCreating || isUpdating;

  // Валидация формы
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    setValues,
  } = useFormValidation(
    {
      name: "",
      price: "",
      image: "",
      category: "",
      description: "",
      stock: "",
    },
    {
      name: [
        validationRules.required("Название"),
        validationRules.minLength(3),
        validationRules.maxLength(100),
      ],
      price: [
        validationRules.required("Цена"),
        validationRules.pattern(/^\d+$/, "Цена должна быть числом"),
      ],
      image: [
        validationRules.required("URL изображения"),
        validationRules.pattern(/^https?:\/\/.+/, "Введите корректный URL"),
      ],
      category: [validationRules.required("Категория")],
      description: [
        validationRules.required("Описание"),
        validationRules.minLength(10),
        validationRules.maxLength(500),
      ],
      stock: [
        validationRules.required("Количество"),
        validationRules.pattern(/^\d+$/, "Количество должно быть числом"),
      ],
    },
  );

  // Заполняем форму при редактировании
  useEffect(() => {
    if (product) {
      setValues({
        name: product.name,
        price: product.price.toString(),
        image: product.image,
        category: product.category,
        description: product.description,
        stock: product.stock.toString(),
      });
    }
  }, [product, setValues]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Валидация
    if (!validateAll()) {
      return;
    }

    // Подготовка данных
    const productData = {
      name: values.name,
      price: parseInt(values.price),
      image: values.image,
      category: values.category,
      description: values.description,
      stock: parseInt(values.stock),
    };

    try {
      if (isEditing) {
        // Обновление
        await updateProduct({ id: product.id, ...productData }).unwrap();
        toast.success(`Товар "${productData.name}" успешно обновлен!`);
      } else {
        // Создание
        await createProduct(productData).unwrap();
        toast.success(`Товар "${productData.name}" успешно создан!`);
      }
      onClose();
    } catch (error) {
      toast.error("Ошибка: " + (error.data || error.message));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {isEditing ? "Редактировать товар" : "Добавить товар"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Название товара <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input-field ${
                touched.name && errors.name
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              placeholder="Смартфон Samsung Galaxy S24"
              disabled={isLoading}
            />
            {touched.name && errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Price and Stock */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Цена (₽) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={values.price}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`input-field ${
                  touched.price && errors.price
                    ? "border-red-500 focus:ring-red-500"
                    : ""
                }`}
                placeholder="89990"
                disabled={isLoading}
              />
              {touched.price && errors.price && (
                <p className="mt-1 text-sm text-red-600">{errors.price}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="stock"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Количество <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="stock"
                name="stock"
                value={values.stock}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`input-field ${
                  touched.stock && errors.stock
                    ? "border-red-500 focus:ring-red-500"
                    : ""
                }`}
                placeholder="15"
                disabled={isLoading}
              />
              {touched.stock && errors.stock && (
                <p className="mt-1 text-sm text-red-600">{errors.stock}</p>
              )}
            </div>
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Категория <span className="text-red-500">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={values.category}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input-field ${
                touched.category && errors.category
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              disabled={isLoading}
            >
              <option value="">Выберите категорию</option>
              <option value="Электроника">Электроника</option>
              <option value="Компьютеры">Компьютеры</option>
              <option value="Аудио">Аудио</option>
              <option value="Носимые устройства">Носимые устройства</option>
              <option value="Планшеты">Планшеты</option>
              <option value="Игры">Игры</option>
            </select>
            {touched.category && errors.category && (
              <p className="mt-1 text-sm text-red-600">{errors.category}</p>
            )}
          </div>

          {/* Image URL */}
          <div>
            <label
              htmlFor="image"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              URL изображения <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              id="image"
              name="image"
              value={values.image}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input-field ${
                touched.image && errors.image
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              placeholder="https://example.com/image.jpg"
              disabled={isLoading}
            />
            {touched.image && errors.image && (
              <p className="mt-1 text-sm text-red-600">{errors.image}</p>
            )}
            {values.image && !errors.image && (
              <img
                src={values.image}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded-lg"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            )}
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Описание <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              rows="4"
              className={`input-field ${
                touched.description && errors.description
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              placeholder="Подробное описание товара..."
              disabled={isLoading}
            />
            {touched.description && errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex space-x-4 pt-6 border-t">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  {isEditing ? "Сохранение..." : "Создание..."}
                </>
              ) : (
                <>{isEditing ? "Сохранить изменения" : "Создать товар"}</>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 btn-secondary disabled:opacity-50"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormModal;
