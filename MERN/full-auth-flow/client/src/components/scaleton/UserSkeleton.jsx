const UserSkeleton = () => {
  return (
    <div className="p-5 space-y-4 animate-pulse">

      {/* Image Skeleton */}
      <div className="h-40 bg-gray-300 rounded-lg"></div>

      {/* Title Skeleton */}
      <div className="h-5 bg-gray-300 rounded w-1/2"></div>

      {/* Description Skeleton */}
      <div className="h-4 bg-gray-300 rounded w-full"></div>

      <div className="h-4 bg-gray-300 rounded w-3/4"></div>

      {/* Button Skeleton */}
      <div className="h-10 bg-gray-300 rounded w-32"></div>

    </div>
  );
};

export default UserSkeleton;