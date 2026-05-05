const SkeletonCard = () => {
  return (
    <div className="card animate-pulse">
      {/* Image skeleton */}
      <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>

      {/* Category skeleton */}
      <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>

      {/* Title skeleton */}
      <div className="space-y-2 mb-3">
        <div className="h-5 bg-gray-200 rounded w-full"></div>
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
      </div>

      {/* Description skeleton */}
      <div className="space-y-2 mb-4">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      </div>

      {/* Rating skeleton */}
      <div className="flex items-center space-x-2 mb-4">
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-gray-200 rounded"></div>
          ))}
        </div>
        <div className="h-4 bg-gray-200 rounded w-16"></div>
      </div>

      {/* Price and button skeleton */}
      <div className="flex items-center justify-between pt-4">
        <div className="h-8 bg-gray-200 rounded w-24"></div>
        <div className="h-10 bg-gray-200 rounded w-28"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
