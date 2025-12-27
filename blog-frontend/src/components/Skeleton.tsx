interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  count?: number;
}

export function Skeleton({ 
  className = '', 
  variant = 'rectangular',
  width,
  height,
  count = 1
}: SkeletonProps) {
  const baseClass = 'animate-pulse bg-gray-200 dark:bg-gray-700';
  
  const variantClass = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const style = {
    width: width ? (typeof width === 'number' ? `${width}px` : width) : undefined,
    height: height ? (typeof height === 'number' ? `${height}px` : height) : undefined,
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`${baseClass} ${variantClass[variant]} ${className}`}
          style={style}
        />
      ))}
    </>
  );
}

// Skeleton para PostCard
export function PostCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600" />
      <div className="p-6 space-y-4">
        <div className="flex justify-between">
          <Skeleton width={80} height={24} className="rounded-full" />
          <Skeleton width={60} height={16} />
        </div>
        <Skeleton height={28} className="w-3/4" />
        <Skeleton height={16} count={3} className="w-full mb-2" />
        <div className="flex justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex gap-4">
            <Skeleton width={100} height={16} />
            <Skeleton width={120} height={16} />
          </div>
          <Skeleton width={80} height={16} />
        </div>
      </div>
    </div>
  );
}

// Skeleton para página de detalle
export function PostDetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <Skeleton height={40} className="w-3/4" />
      <div className="flex gap-4">
        <Skeleton width={100} height={24} className="rounded-full" />
        <Skeleton width={150} height={24} />
      </div>
      <Skeleton height={200} className="w-full" />
      <Skeleton height={20} count={8} className="w-full mb-3" />
    </div>
  );
}

// Skeleton para tabla
export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4">
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} height={40} className="flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}
