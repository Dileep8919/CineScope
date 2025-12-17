import React from 'react';

// Loading skeleton for news cards
export const NewsCardSkeleton = () => {
  return (
    <div className="bg-cinema-dark rounded-xl overflow-hidden border border-cinema-gold/10 animate-pulse">
      {/* Image skeleton */}
      <div className="h-48 md:h-56 bg-gray-700"></div>
      
      {/* Content skeleton */}
      <div className="p-5">
        {/* Badges */}
        <div className="flex space-x-2 mb-3">
          <div className="h-6 w-20 bg-gray-700 rounded-full"></div>
          <div className="h-6 w-24 bg-gray-700 rounded-full"></div>
        </div>

        {/* Title */}
        <div className="space-y-2 mb-3">
          <div className="h-5 bg-gray-700 rounded w-full"></div>
          <div className="h-5 bg-gray-700 rounded w-3/4"></div>
        </div>

        {/* Excerpt */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-700 rounded w-5/6"></div>
        </div>

        {/* Meta */}
        <div className="flex justify-between pt-4 border-t border-cinema-gold/10">
          <div className="h-3 bg-gray-700 rounded w-24"></div>
          <div className="h-3 bg-gray-700 rounded w-20"></div>
        </div>
      </div>
    </div>
  );
};

// Loading skeleton for trending cards
export const TrendingCardSkeleton = () => {
  return (
    <div className="bg-cinema-darker rounded-xl overflow-hidden border border-cinema-red/20 animate-pulse">
      {/* Rank badge */}
      <div className="absolute top-4 left-4 z-10 w-10 h-10 bg-gray-700 rounded-full"></div>

      {/* Image */}
      <div className="h-40 bg-gray-700"></div>

      {/* Content */}
      <div className="p-5">
        <div className="h-4 w-20 bg-gray-700 rounded mb-2"></div>
        <div className="space-y-2 mb-3">
          <div className="h-5 bg-gray-700 rounded w-full"></div>
          <div className="h-5 bg-gray-700 rounded w-2/3"></div>
        </div>
        <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-700 rounded w-1/2"></div>
      </div>
    </div>
  );
};

// Grid of loading skeletons
export const NewsGridSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <NewsCardSkeleton key={index} />
      ))}
    </div>
  );
};

// Trending section skeleton
export const TrendingSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <TrendingCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default {
  NewsCardSkeleton,
  TrendingCardSkeleton,
  NewsGridSkeleton,
  TrendingSkeleton,
};

