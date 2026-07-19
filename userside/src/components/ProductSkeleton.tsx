export default function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-4 h-full border border-gray-100 flex flex-col animate-pulse">
      {/* Image Container Skeleton */}
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-gray-200"></div>

      {/* Product Info Skeleton */}
      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div className="h-3 w-16 bg-gray-200 rounded"></div>
          <div className="h-3 w-8 bg-gray-200 rounded"></div>
        </div>
        
        <div className="h-4 w-3/4 bg-gray-200 rounded mb-4"></div>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-5 w-16 bg-gray-200 rounded"></div>
          </div>
          
          {/* Colors Skeleton */}
          <div className="flex gap-1">
            <div className="w-4 h-4 rounded-full bg-gray-200"></div>
            <div className="w-4 h-4 rounded-full bg-gray-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
