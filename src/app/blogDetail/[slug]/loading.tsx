export default function Loading() {
  return (
    <div className="animate-pulse bg-white min-h-screen">
      {/* Breadcrumb Skeleton */}
      <div className="border border-gray-100">
        <div className="max-w-[1512px] mx-auto px-6 lg:px-24 py-3">
          <div className="h-4 bg-gray-200 rounded w-64"></div>
        </div>
      </div>
      
      {/* Main Content Skeleton */}
      <div className="max-w-[1512px] mx-auto px-6 lg:px-24 py-12 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
          {/* Left Content Skeleton */}
          <div className="flex-1 w-full">
            {/* Title Section */}
            <div className="mb-[20px] lg:mb-[30px]">
              <div className="h-10 bg-gray-200 rounded w-4/5 md:w-3/4 mb-[10px]"></div>
              <div className="h-10 bg-gray-200 rounded w-3/5 md:w-1/2 mb-[10px]"></div>
              <div className="h-4 bg-gray-200 rounded w-64 mt-4"></div>
            </div>
            
            {/* Featured Image Skeleton */}
            <div className="w-full h-[300px] md:h-[400px] bg-gray-200 rounded-lg mb-6 lg:mb-8"></div>
            
            {/* Article Content Skeleton */}
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-11/12"></div>
              <div className="h-4 bg-gray-200 rounded w-full mt-8"></div>
              <div className="h-4 bg-gray-200 rounded w-10/12"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-9/12 mt-8"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
            </div>
          </div>
          
          {/* Right Sidebar Skeleton */}
          <div className="hidden lg:flex flex-col w-[344px]">
            {/* Categories */}
            <div className="border-b border-gray-100 pb-[10px] mb-5">
              <div className="h-6 bg-gray-200 rounded w-32"></div>
            </div>
            <div className="space-y-4 mt-2">
              <div className="h-4 bg-gray-200 rounded w-48"></div>
              <div className="h-4 bg-gray-200 rounded w-40"></div>
              <div className="h-4 bg-gray-200 rounded w-52"></div>
              <div className="h-4 bg-gray-200 rounded w-44"></div>
            </div>
            
            {/* Latest Posts */}
            <div className="border-b border-gray-100 pb-[10px] mt-[50px] mb-5">
              <div className="h-6 bg-gray-200 rounded w-36"></div>
            </div>
            <div className="flex flex-col gap-5 mt-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-[15px]">
                  <div className="min-w-[100px] h-[70px] bg-gray-200 rounded shrink-0"></div>
                  <div className="space-y-2 flex-1 pt-1">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/5"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
