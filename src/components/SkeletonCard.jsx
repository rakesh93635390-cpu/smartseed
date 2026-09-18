import React from "react";

const SkeletonCard = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      
      {/* Image Skeleton */}
      <div className="h-56 animate-pulse bg-gray-200"></div>

      {/* Content */}
      <div className="space-y-4 p-5 animate-pulse">

        {/* Category */}
        <div className="h-3 w-20 rounded bg-gray-200"></div>

        {/* Product Name */}
        <div className="h-6 w-3/4 rounded bg-gray-200"></div>

        {/* Price */}
        <div className="h-5 w-24 rounded bg-gray-200"></div>

        {/* Button */}
        <div className="h-12 w-full rounded-xl bg-gray-200"></div>

      </div>
    </div>
  );
};

export default SkeletonCard;