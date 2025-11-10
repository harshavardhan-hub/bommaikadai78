import { Star } from 'lucide-react';
import clsx from 'clsx';

export const Rating = ({ 
  rating = 0, 
  maxRating = 5, 
  size = 'md', 
  showNumber = true,
  reviews = null,
  className = '' 
}) => {
  const sizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const stars = Array.from({ length: maxRating }, (_, index) => {
    const starValue = index + 1;
    const isFilled = starValue <= Math.floor(rating);
    const isPartial = starValue === Math.ceil(rating) && rating % 1 !== 0;
    const fillPercentage = isPartial ? (rating % 1) * 100 : 0;

    return (
      <div key={index} className="relative">
        {isPartial ? (
          <>
            <Star className={clsx(sizes[size], 'text-slate-300')} fill="currentColor" />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fillPercentage}%` }}
            >
              <Star className={clsx(sizes[size], 'text-amber-400')} fill="currentColor" />
            </div>
          </>
        ) : (
          <Star
            className={clsx(
              sizes[size],
              isFilled ? 'text-amber-400' : 'text-slate-300'
            )}
            fill="currentColor"
          />
        )}
      </div>
    );
  });

  return (
    <div className={clsx('flex items-center gap-1', className)}>
      <div className="flex items-center gap-0.5">{stars}</div>
      {showNumber && (
        <span className={clsx('font-medium text-slate-700', textSizes[size])}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviews !== null && (
        <span className={clsx('text-slate-500', textSizes[size])}>
          ({reviews})
        </span>
      )}
    </div>
  );
};
