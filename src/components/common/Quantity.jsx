import { Minus, Plus } from 'lucide-react';
import clsx from 'clsx';

export const Quantity = ({
  value = 1,
  min = 1,
  max = 99,
  onChange,
  size = 'md',
  disabled = false,
  className = '',
}) => {
  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleInputChange = (e) => {
    const newValue = parseInt(e.target.value) || min;
    if (newValue >= min && newValue <= max) {
      onChange(newValue);
    }
  };

  const sizes = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  };

  const buttonSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const inputSizes = {
    sm: 'w-12 text-sm',
    md: 'w-14 text-base',
    lg: 'w-16 text-lg',
  };

  return (
    <div className={clsx('inline-flex items-center border border-slate-300 rounded-lg', sizes[size], className)}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || value <= min}
        className={clsx(
          'flex items-center justify-center border-r border-slate-300 hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed',
          buttonSizes[size]
        )}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>

      <input
        type="number"
        value={value}
        onChange={handleInputChange}
        min={min}
        max={max}
        disabled={disabled}
        className={clsx(
          'text-center font-semibold border-0 outline-none bg-transparent',
          inputSizes[size]
        )}
        aria-label="Quantity"
      />

      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || value >= max}
        className={clsx(
          'flex items-center justify-center border-l border-slate-300 hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed',
          buttonSizes[size]
        )}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
};
