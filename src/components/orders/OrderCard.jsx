import { useState } from "react";
import { useDispatch } from "react-redux";
import { cancelOrder, updateOrderStatus } from "../../store/slices/ordersSlice";
import { useToast } from "../common/ToastContainer";
import OrderStatusBadge from "./OrderStatusBadge";

const OrderCard = ({ order }) => {
  const dispatch = useDispatch();
  const toast = useToast();
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleCancelOrder = () => {
    if (
      window.confirm(
        "Вы уверены, что хотите отменить этот заказ? Это действие нельзя отменить.",
      )
    ) {
      dispatch(cancelOrder(order.id));
      toast.success("Заказ успешно отменен");
    }
  };

  const handleSimulateDelivery = () => {
    dispatch(updateOrderStatus({ orderId: order.id, status: "delivered" }));
    toast.success("Заказ помечен как доставленный");
  };

  return (
    <div className="card hover:shadow-xl transition-all duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-bold text-gray-900">{order.id}</h3>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="text-sm text-gray-600">
            Оформлен: {formatDate(order.createdAt)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {order.totalAmount.toLocaleString("ru-RU")} ₽
          </p>
          <p className="text-sm text-gray-600">
            {order.items.reduce((sum, item) => sum + item.quantity, 0)}{" "}
            {order.items.reduce((sum, item) => sum + item.quantity, 0) === 1
              ? "товар"
              : "товара"}
          </p>
        </div>
      </div>

      {/* Items Preview */}
      <div className="py-4">
        <div className="flex items-center space-x-4 overflow-x-auto pb-2">
          {order.items.slice(0, 4).map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 relative group"
              title={item.name}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200 group-hover:border-blue-500 transition-colors"
              />
              {item.quantity > 1 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg">
                  {item.quantity}
                </span>
              )}
            </div>
          ))}
          {order.items.length > 4 && (
            <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 font-semibold">
              +{order.items.length - 4}
            </div>
          )}
        </div>
      </div>

      {/* Expandable Details */}
      {isExpanded && (
        <div className="py-4 border-t border-gray-200 space-y-4 animate-fade-in">
          {/* Items List */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Товары:</h4>
            <div className="space-y-2">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">
                        {item.price.toLocaleString("ru-RU")} ₽ × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
          {order.shippingAddress && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Адрес доставки:
              </h4>
              <p className="text-gray-700">{order.shippingAddress}</p>
            </div>
          )}

          {/* Payment Method */}
          {order.paymentMethod && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Способ оплаты:
              </h4>
              <p className="text-gray-700">{order.paymentMethod}</p>
            </div>
          )}

          {/* Delivery Info */}
          {order.status === "processing" && order.estimatedDelivery && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-blue-900">
                    Ожидаемая дата доставки:
                  </p>
                  <p className="text-blue-700">
                    {formatDate(order.estimatedDelivery)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {order.status === "delivered" && order.deliveredAt && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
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
                <div>
                  <p className="font-semibold text-green-900">
                    Заказ доставлен:
                  </p>
                  <p className="text-green-700">
                    {formatDate(order.deliveredAt)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-200">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn-secondary text-sm flex items-center space-x-2"
        >
          <svg
            className={`w-4 h-4 transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
          <span>{isExpanded ? "Скрыть детали" : "Показать детали"}</span>
        </button>

        {order.status === "processing" && (
          <>
            <button
              onClick={handleCancelOrder}
              className="btn-secondary text-sm text-red-600 hover:bg-red-50 border-red-300 flex items-center space-x-2"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              <span>Отменить заказ</span>
            </button>

            {/* Demo button to simulate delivery */}
            <button
              onClick={handleSimulateDelivery}
              className="btn-secondary text-sm text-green-600 hover:bg-green-50 border-green-300 flex items-center space-x-2"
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
              <span>Пометить доставленным</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderCard;
