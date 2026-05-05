const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">О нас</h1>

      <div className="space-y-6">
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">
            ShopApp - Ваш надежный интернет-магазин
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Мы предлагаем широкий ассортимент качественной электроники и
            гаджетов по выгодным ценам. Наша миссия - сделать современные
            технологии доступными для каждого.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-bold mb-2">Быстрая доставка</h3>
            <p className="text-gray-600">
              Доставим ваш заказ в течение 1-3 дней
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-bold mb-2">Гарантия качества</h3>
            <p className="text-gray-600">
              Все товары сертифицированы и имеют гарантию
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-bold mb-2">Удобная оплата</h3>
            <p className="text-gray-600">Принимаем все виды оплаты</p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Наши преимущества</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Широкий ассортимент товаров от ведущих производителей</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Конкурентные цены и регулярные акции</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Профессиональная консультация специалистов</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Удобная система возврата и обмена</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Программа лояльности для постоянных клиентов</span>
            </li>
          </ul>
        </div>

        <div className="card bg-blue-50">
          <h2 className="text-2xl font-bold mb-4">Контакты</h2>
          <div className="space-y-2 text-gray-700">
            <p>
              <strong>Телефон:</strong> +7 (999) 123-45-67
            </p>
            <p>
              <strong>Email:</strong> info@shopapp.ru
            </p>
            <p>
              <strong>Адрес:</strong> г. Москва, ул. Примерная, д. 123
            </p>
            <p>
              <strong>Режим работы:</strong> Пн-Пт: 9:00-21:00, Сб-Вс:
              10:00-20:00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
