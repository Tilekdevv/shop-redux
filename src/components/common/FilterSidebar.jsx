import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setCategory,
  setPriceRange,
  applyPriceRange,
  resetFilters,
} from "../../store/slices/filterSlice";

const FilterSidebar = ({ categories, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { selectedCategory, priceRange, appliedPriceRange } = useSelector(
    (state) => state.filter,
  );

  const [localMinPrice, setLocalMinPrice] = useState(priceRange.min);
  const [localMaxPrice, setLocalMaxPrice] = useState(priceRange.max);

  // Синхронизация локального состояния с Redux
  useEffect(() => {
    setLocalMinPrice(priceRange.min);
    setLocalMaxPrice(priceRange.max);
  }, [priceRange]);

  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
  };

  const handlePriceChange = (type, value) => {
    const numValue = parseInt(value) || 0;
    if (type === "min") {
      setLocalMinPrice(numValue);
    } else {
      setLocalMaxPrice(numValue);
    }
  };

  const handleApplyPrice = () => {
    dispatch(
      setPriceRange({
        min: localMinPrice,
        max: localMaxPrice,
      }),
    );
    dispatch(applyPriceRange());
  };

  const handleResetFilters = () => {
    dispatch(resetFilters());
    setLocalMinPrice(0);
    setLocalMaxPrice(200000);
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    appliedPriceRange.min !== 0 ||
    appliedPriceRange.max !== 200000;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen lg:h-auto
          w-80 lg:w-full
          bg-white rounded-2xl shadow-xl lg:shadow-lg
          p-6 space-y-6
          z-50 lg:z-0
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <svg
              className="w-6 h-6 mr-2 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Фильтры
          </h2>
          <button
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-600"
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

        {/* Reset Button */}
        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="w-full btn-secondary text-sm flex items-center justify-center space-x-2 animate-scale-in"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span>Сбросить фильтры</span>
          </button>
        )}

        {/* Categories */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <span className="w-1 h-5 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full mr-2"></span>
            Категории
          </h3>
          <div className="space-y-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`
                  w-full text-left px-4 py-3 rounded-xl font-medium
                  transition-all duration-200 transform hover:scale-[1.02]
                  ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <span>{category === "all" ? "Все категории" : category}</span>
                  {selectedCategory === category && (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <span className="w-1 h-5 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full mr-2"></span>
            Цена
          </h3>

          {/* Price Inputs */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                От
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={localMinPrice}
                  onChange={(e) => handlePriceChange("min", e.target.value)}
                  className="w-full px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0"
                  min="0"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                  ₽
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                До
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={localMaxPrice}
                  onChange={(e) => handlePriceChange("max", e.target.value)}
                  className="w-full px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="200000"
                  min="0"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                  ₽
                </span>
              </div>
            </div>
          </div>

          {/* Apply Button */}
          <button
            onClick={handleApplyPrice}
            className="w-full btn-primary text-sm flex items-center justify-center space-x-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>Применить</span>
          </button>

          {/* Current Range Display */}
          {(appliedPriceRange.min !== 0 ||
            appliedPriceRange.max !== 200000) && (
            <div className="p-3 bg-blue-50 rounded-lg animate-scale-in">
              <p className="text-sm text-blue-900 font-medium">
                Текущий диапазон:
              </p>
              <p className="text-lg font-bold text-blue-600">
                {appliedPriceRange.min.toLocaleString()} ₽ -{" "}
                {appliedPriceRange.max.toLocaleString()} ₽
              </p>
            </div>
          )}
        </div>

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div className="pt-4 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              Активные фильтры:
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedCategory !== "all" && (
                <span className="badge badge-primary text-xs">
                  {selectedCategory}
                </span>
              )}
              {(appliedPriceRange.min !== 0 ||
                appliedPriceRange.max !== 200000) && (
                <span className="badge badge-primary text-xs">
                  {appliedPriceRange.min.toLocaleString()} ₽ -{" "}
                  {appliedPriceRange.max.toLocaleString()} ₽
                </span>
              )}
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default FilterSidebar;
