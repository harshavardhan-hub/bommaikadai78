import { formatINR } from '@utils/currency';
import { calculateDiscount } from '@utils/currency';
import { Badge } from './Badge';
import clsx from 'clsx';

export const Price = ({
  price,
  comparePrice = null,
  flashSalePrice = null,
  size = 'md',
  showBadge = true,
  className = '',
}) => {
  const effectivePrice = flashSalePrice || price;
  const originalPrice = comparePrice || (flashSalePrice ? price : null);
  const discount = originalPrice ? calculateDiscount(originalPrice, effectivePrice) : 0;

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const compareTextSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  return (
    <div className={clsx('flex items-center gap-2 flex-wrap', className)}>
      <span className={clsx('font-bold text-slate-900', textSizes[size])}>
        {formatINR(effectivePrice)}
      </span>
      
      {originalPrice && (
        <>
          <span
            className={clsx(
              'text-slate-500 line-through',
              compareTextSizes[size]
            )}
          >
            {formatINR(originalPrice)}
          </span>
          
          {showBadge && discount > 0 && (
            <Badge variant="sale" size="sm">
              {discount}% OFF
            </Badge>
          )}
        </>
      )}
    </div>
  );
};
