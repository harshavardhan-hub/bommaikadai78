import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Clock } from 'lucide-react';
import { ProductCard } from '@components/cards/ProductCard';
import { useCountdown } from '@hooks/useCountdown';
import productsData from '@data/products.json';
import 'swiper/css';
import 'swiper/css/navigation';

export const FlashSale = () => {
  const flashSaleProducts = productsData.products.filter((p) => p.isFlashSale);
  const targetDate = '2025-11-15T23:59:59';
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate);

  if (isExpired || flashSaleProducts.length === 0) return null;

  return (
    <section className="section-spacing bg-gradient-to-br from-red-50 to-amber-50">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-2"
            >
              <span className="text-3xl animate-pulse">⚡</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900">
                Flash Sale
              </h2>
            </motion.div>
            <p className="text-slate-600">Limited time offers - Hurry up!</p>
          </div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <Clock className="h-6 w-6 text-red-500" />
            <div className="flex items-center gap-2">
              <TimeBlock value={days} label="Days" />
              <span className="text-2xl font-bold text-slate-400">:</span>
              <TimeBlock value={hours} label="Hours" />
              <span className="text-2xl font-bold text-slate-400">:</span>
              <TimeBlock value={minutes} label="Mins" />
              <span className="text-2xl font-bold text-slate-400">:</span>
              <TimeBlock value={seconds} label="Secs" />
            </div>
          </motion.div>
        </div>

        {/* Products Slider */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          navigation
          breakpoints={{
            320: { slidesPerView: 1.2 },
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="flash-sale-swiper"
        >
          {flashSaleProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .flash-sale-swiper .swiper-button-next,
        .flash-sale-swiper .swiper-button-prev {
          background: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .flash-sale-swiper .swiper-button-next:after,
        .flash-sale-swiper .swiper-button-prev:after {
          font-size: 18px;
          color: #ef4444;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
};

const TimeBlock = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="bg-white rounded-lg px-3 py-2 shadow-md min-w-[60px] text-center">
      <span className="font-bold text-2xl text-red-500">
        {String(value).padStart(2, '0')}
      </span>
    </div>
    <span className="text-xs text-slate-600 mt-1 font-medium">{label}</span>
  </div>
);
