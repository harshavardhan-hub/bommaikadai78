import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import { ProductCard } from '@components/cards/ProductCard';
import { useCountdown } from '@hooks/useCountdown';
import productsData from '@data/products.json';

export const FlashSale = () => {
  const flashSaleProducts = productsData.products.filter((p) => p.isFlashSale);
  const targetDate = '2025-11-15T23:59:59';
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate);

  useSEO({
    title: 'Flash Sale',
    description: 'Limited time offers on premium toys. Up to 50% off!',
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-red-500 to-amber-500 text-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-4xl animate-pulse">⚡</span>
              <h1 className="font-heading font-bold text-4xl md:text-5xl">
                Flash Sale
              </h1>
            </div>
            <p className="text-lg text-white/90 mb-8">
              Limited time offers - Hurry up!
            </p>

            {/* Countdown Timer */}
            {!isExpired && (
              <div className="flex items-center justify-center gap-3">
                <Clock className="h-6 w-6" />
                <div className="flex items-center gap-2">
                  <TimeBlock value={days} label="Days" />
                  <span className="text-2xl font-bold">:</span>
                  <TimeBlock value={hours} label="Hours" />
                  <span className="text-2xl font-bold">:</span>
                  <TimeBlock value={minutes} label="Mins" />
                  <span className="text-2xl font-bold">:</span>
                  <TimeBlock value={seconds} label="Secs" />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Products */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashSaleProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TimeBlock = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="bg-white text-red-500 rounded-lg px-3 py-2 shadow-md min-w-[60px] text-center">
      <span className="font-bold text-2xl">
        {String(value).padStart(2, '0')}
      </span>
    </div>
    <span className="text-xs mt-1 font-medium">{label}</span>
  </div>
);
