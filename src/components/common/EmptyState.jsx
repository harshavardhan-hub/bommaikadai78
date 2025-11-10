import { motion } from 'framer-motion';
import { Button } from './Button';

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}
    >
      {Icon && (
        <div className="mb-4 p-4 bg-slate-100 rounded-full">
          <Icon className="h-12 w-12 text-slate-400" />
        </div>
      )}
      
      <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
      
      {description && (
        <p className="text-slate-600 mb-6 max-w-md">{description}</p>
      )}
      
      {actionLabel && onAction && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </motion.div>
  );
};
