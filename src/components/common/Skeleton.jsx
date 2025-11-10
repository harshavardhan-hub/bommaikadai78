import clsx from 'clsx';

export const Skeleton = ({ 
  width = '100%', 
  height = '20px', 
  variant = 'rectangular',
  className = '' 
}) => {
  const variants = {
    rectangular: 'rounded',
    circular: 'rounded-full',
    text: 'rounded',
  };

  return (
    <div
      className={clsx('skeleton', variants[variant], className)}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
};

// Product Card Skeleton
export const ProductCardSkeleton = () => {
  return (
    <div className="card p-4 space-y-3">
      <Skeleton height="200px" />
      <Skeleton width="60%" height="16px" />
      <Skeleton width="40%" height="16px" />
      <div className="flex gap-2">
        <Skeleton width="80px" height="24px" />
        <Skeleton width="60px" height="24px" />
      </div>
      <Skeleton height="40px" />
    </div>
  );
};

// Collection Card Skeleton
export const CollectionCardSkeleton = () => {
  return (
    <div className="card overflow-hidden">
      <Skeleton height="200px" />
      <div className="p-4 space-y-2">
        <Skeleton width="70%" height="20px" />
        <Skeleton width="40%" height="16px" />
      </div>
    </div>
  );
};
