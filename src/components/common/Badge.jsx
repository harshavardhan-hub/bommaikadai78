import clsx from 'clsx';

export const Badge = ({ children, variant = 'default', size = 'md', className = '' }) => {
  const baseClasses = 'inline-flex items-center font-semibold rounded-full';

  const variants = {
    default: 'bg-slate-100 text-slate-800',
    sale: 'bg-red-500 text-white',
    new: 'bg-green-500 text-white',
    hot: 'bg-amber-500 text-white',
    soldOut: 'bg-slate-300 text-slate-700',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
    danger: 'bg-red-100 text-red-800',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };

  const classes = clsx(
    baseClasses,
    variants[variant],
    sizes[size],
    className
  );

  return <span className={classes}>{children}</span>;
};
