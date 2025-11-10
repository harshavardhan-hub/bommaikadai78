import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { ProductCard } from '@components/cards/ProductCard';
import { Button } from '@components/common/Button';
import { Link } from 'react-router-dom';
import productsData from '@data/products.json';

export const HotSelling = () => {
  const hotProducts = productsData.products
    .filter((p) => p.isFeatured)
    .slice(0, 8);

  return (
    <section className="section-spacing bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-full font-semibold mb-4">
            <TrendingUp className="h-5 w-5" />
            <span>Trending Now</span>
          </div>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mb-3">
            Hot Selling Products
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Most loved toys by our customers. Don't miss out on these bestsellers!
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {hotProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to="/products">
            <Button size="lg" variant="secondary">
              View All Products
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
