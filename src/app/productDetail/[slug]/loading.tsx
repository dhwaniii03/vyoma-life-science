export default function Loading() {
  return (
    <div className="animate-pulse bg-white min-h-screen pt-24 pb-12">
      <div className="max-w-[1512px] mx-auto px-6 lg:px-24">
        {/* Breadcrumb Skeleton */}
        <div className="h-4 bg-gray-200 rounded w-64 mb-12"></div>
        
        {/* Main Content Skeleton */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
          {/* Left Side: Image Skeleton */}
          <div className="w-full lg:w-[45%]">
            <div className="w-full aspect-square md:aspect-[4/3] bg-gray-200 rounded-2xl"></div>
          </div>
          
          {/* Right Side: Text Skeletons */}
          <div className="w-full lg:w-[55%] flex flex-col pt-4">
            <div className="h-10 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-8"></div>
            
            <div className="space-y-4 mb-8">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/5"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
            
            <div className="h-12 bg-gray-200 rounded mt-4 w-40"></div>
            
            {/* Features Skeleton */}
            <div className="grid grid-cols-2 gap-4 mt-12 border-t pt-8">
               <div className="h-16 bg-gray-200 rounded w-full"></div>
               <div className="h-16 bg-gray-200 rounded w-full"></div>
               <div className="h-16 bg-gray-200 rounded w-full"></div>
               <div className="h-16 bg-gray-200 rounded w-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
