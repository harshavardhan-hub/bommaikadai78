import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const heroSlides = [
  {
    id: 1,
    title: 'Toys That Spark Joy!',
    subtitle: 'Discover Premium Toys for Kids of All Ages',
    description: 'Shop the latest collections with exciting deals and fast delivery',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1600&h=800&fit=crop&q=80',
    cta: 'Shop Now',
    link: '/collections',
    bgColor: 'from-red-500 to-pink-500',
  },
  {
    id: 2,
    title: 'Educational & Fun',
    subtitle: 'Build, Learn, and Grow Together',
    description: 'STEM toys that combine education with entertainment',
    image: 'https://www.collegenp.com/uploads/2023/04/Educational-Activities-for-School-Children.jpg',
    cta: 'Explore Learning',
    link: '/collections/educational-toys',
    bgColor: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    title: 'Flash Sale Alert!',
    subtitle: 'Up to 50% Off on Selected Items',
    description: 'Limited time offers on your favorite toys',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&h=800&fit=crop&q=80',
    cta: 'Grab Deals',
    link: '/collections',
    bgColor: 'from-amber-500 to-orange-500',
  },
];

export const Hero = () => {
  return (
    <section className="relative bg-slate-100">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{
          crossFade: true
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        loop={true}
        speed={1000}
        className="hero-swiper"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-[500px] md:h-[600px] w-full">
              {/* Background Image - Using img tag for better reliability */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
                style={{ display: 'block' }}
              />

              {/* Overlay Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor} opacity-75`} />

              {/* Content */}
              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
                <div className="h-full flex items-center">
                  <div className="max-w-2xl text-white">
                    <p className="text-sm md:text-base font-semibold mb-3 tracking-wider uppercase">
                      {slide.subtitle}
                    </p>

                    <h2 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-4 leading-tight">
                      {slide.title}
                    </h2>

                    <p className="text-lg md:text-xl mb-8 text-white/90">
                      {slide.description}
                    </p>

                    <Link
                      to={slide.link}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all hover:gap-3 shadow-xl"
                    >
                      {slide.cta}
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        .hero-swiper {
          width: 100%;
          height: 100%;
        }
        
        .hero-swiper .swiper-wrapper {
          position: relative;
        }
        
        .hero-swiper .swiper-slide {
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }
        
        .hero-swiper .swiper-slide-active {
          opacity: 1;
        }
        
        .hero-swiper .swiper-slide img {
          display: block !important;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .hero-swiper .swiper-pagination {
          bottom: 30px !important;
          z-index: 20;
        }
        
        .hero-swiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          margin: 0 6px;
          background: rgba(255, 255, 255, 0.6) !important;
          opacity: 1 !important;
        }
        
        .hero-swiper .swiper-pagination-bullet-active {
          background: white !important;
        }
      `}</style>
    </section>
  );
};
