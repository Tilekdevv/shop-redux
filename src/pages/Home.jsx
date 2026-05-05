import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetProductsQuery } from "../services/api";
import ProductCard from "../components/common/ProductCard";
import SkeletonCard from "../components/common/SkeletonCard";
import FilterSidebar from "../components/common/FilterSidebar";

const Home = () => {
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  const { searchQuery } = useSelector((state) => state.search);
  const { selectedCategory, appliedPriceRange } = useSelector(
    (state) => state.filter,
  );
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Получаем уникальные категории
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Комбинированная фильтрация: поиск + категория + цена
  const filteredProducts = products.filter((product) => {
    // Поиск по названию и описанию
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Фильтр по категории
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    // Фильтр по цене
    const matchesPrice =
      product.price >= appliedPriceRange.min &&
      product.price <= appliedPriceRange.max;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Error состояние
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
            <svg
              className="w-10 h-10 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Ошибка загрузки
          </h2>
          <p className="text-gray-600 mb-6">
            {error.data || "Не удалось загрузить товары"}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white rounded-3xl p-8 md:p-16 overflow-hidden shadow-2xl">
        {/* Animated background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-scale-in">
            Добро пожаловать в ShopApp
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Лучшие товары по выгодным ценам
          </p>
          <p className="text-lg text-white/80">
            Используйте поиск в шапке сайта для быстрого поиска товаров
          </p>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter Sidebar */}
        <div className="lg:w-80 flex-shrink-0">
          <FilterSidebar
            categories={categories}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
          />
        </div>

        {/* Products Section */}
        <div className="flex-1 space-y-6">
          {/* Mobile Filter Button & Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center">
              <span className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full mr-3"></span>
              {selectedCategory !== "all" ? selectedCategory : "Все товары"}
            </h2>
            <div className="flex items-center space-x-3">
              <div className="badge badge-primary text-sm">
                {isLoading ? "..." : `${filteredProducts.length} товаров`}
              </div>
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden btn-secondary text-sm flex items-center space-x-2"
              >
                <svg
                  className="w-5 h-5"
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
                <span>Фильтры</span>
              </button>
            </div>
          </div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className="animate-scale-in"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Ничего не найдено
              </h3>
              <p className="text-gray-600 mb-6">
                Попробуйте изменить параметры поиска или фильтры
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
