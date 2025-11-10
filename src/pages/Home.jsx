import { useSEO } from '@hooks/useSEO';
import { Hero } from '@components/sections/Hero';
import { FlashSale } from '@components/sections/FlashSale';
import { HotSelling } from '@components/sections/HotSelling';
import { Categories } from '@components/sections/Categories';
import { Newsletter } from '@components/sections/Newsletter';
import productsData from '@data/products.json';

export const Home = () => {
  // Debug: Check if products are loaded
  console.log('Products loaded in Home:', productsData.products);

  useSEO({
    title: 'Home',
    description: 'Discover premium toys for kids of all ages. Shop the latest collections with exciting deals and fast delivery.',
  });

  return (
    <div>
      <Hero />
      <FlashSale />
      <Categories />
      <HotSelling />
      <Newsletter />
    </div>
  );
};
