import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../../store/slices/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="card flex items-center space-x-4">
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 object-cover rounded-lg"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
        <p className="text-sm text-gray-600">{item.category}</p>
        <p className="text-lg font-bold text-gray-900 mt-2">
          {item.price.toLocaleString("ru-RU")} ₽
        </p>
      </div>
      <div className="flex items-center space-x-3">
        <button
          onClick={() => dispatch(decreaseQuantity(item.id))}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
        >
          -
        </button>
        <span className="text-lg font-semibold w-8 text-center">
          {item.quantity}
        </span>
        <button
          onClick={() => dispatch(increaseQuantity(item.id))}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300"
        >
          +
        </button>
      </div>
      <div className="text-right">
        <p className="text-xl font-bold text-gray-900">
          {item.totalPrice.toLocaleString("ru-RU")} ₽
        </p>
        <button
          onClick={() => dispatch(removeFromCart(item.id))}
          className="text-red-500 hover:text-red-700 text-sm mt-2"
        >
          Удалить
        </button>
      </div>
    </div>
  );
};

export default CartItem;
