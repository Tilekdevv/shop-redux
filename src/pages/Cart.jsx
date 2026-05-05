import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/common/CartItem";
import { clearCart } from "../store/slices/cartSlice";
import { createOrder } from "../store/slices/ordersSlice";
import { useToast } from "../components/common/ToastContainer";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const { items, totalQuantity, totalPrice } = useSelector(
    (state) => state.cart,
  );
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const handleClearCart = () => {
    if (window.confirm("Вы уверены, что хотите очистить корзину?")) {
      dispatch(clearCart());
      toast.info("Корзина очищена");
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error("Войдите в систему для оформления заказа");
      navigate("/login");
      return;
    }

    // Создаем заказ
    dispatch(
      createOrder({
        userId: user.id,
        items: items,
        totalAmount: totalPrice,
        shippingAddress: "Адрес доставки (будет добавлен позже)",
        paymentMethod: "Оплата при получении",
      }),
    );

    // Очищаем корзину
    dispatch(clearCart());

    // Показываем уведомление
    toast.success("Заказ успешно оформлен!");

    // Перенаправляем на страницу заказов
    navigate("/orders");
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <svg
          className="w-24 h-24 mx-auto text-gray-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Корзина пуста</h2>
        <p className="text-gray-600 mb-8">
          Добавьте товары, чтобы начать покупки
        </p>
        <Link to="/" className="btn-primary">
          Перейти к покупкам
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Корзина</h1>
        <button
          onClick={handleClearCart}
          className="text-red-500 hover:text-red-700"
        >
          Очистить корзину
        </button>
      </div>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="card bg-gray-100">
        <div className="space-y-3">
          <div className="flex justify-between text-lg">
            <span className="text-gray-600">Товаров:</span>
            <span className="font-semibold">{totalQuantity} шт.</span>
          </div>
          <div className="flex justify-between text-2xl font-bold border-t pt-3">
            <span>Итого:</span>
            <span className="text-blue-600">
              {totalPrice.toLocaleString("ru-RU")} ₽
            </span>
          </div>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full btn-primary mt-6 text-lg py-3"
        >
          Оформить заказ
        </button>
        <Link
          to="/"
          className="block text-center text-blue-600 hover:underline mt-4"
        >
          Продолжить покупки
        </Link>
      </div>
    </div>
  );
};

export default Cart;
