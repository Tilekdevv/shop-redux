const OrderStatusBadge = ({ status }) => {
  const statusConfig = {
    processing: {
      label: "В обработке",
      color: "bg-blue-100 text-blue-800 border-blue-200",
      icon: (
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
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    shipped: {
      label: "Отправлен",
      color: "bg-purple-100 text-purple-800 border-purple-200",
      icon: (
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
            d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
          />
        </svg>
      ),
    },
    delivered: {
      label: "Доставлен",
      color: "bg-green-100 text-green-800 border-green-200",
      icon: (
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
      ),
    },
    cancelled: {
      label: "Отменен",
      color: "bg-red-100 text-red-800 border-red-200",
      icon: (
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
      ),
    },
  };

  const config = statusConfig[status] || statusConfig.processing;

  return (
    <span
      className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-semibold border ${config.color}`}
    >
      {config.icon}
      <span>{config.label}</span>
    </span>
  );
};

export default OrderStatusBadge;
