import { motion } from 'framer-motion';
import { CollectionCardGrid } from '@components/cards/CollectionCard';
import collectionsData from '@data/collections.json';

export const Categories = () => {
  const featuredCollections = collectionsData.collections
    .filter((c) => c.isFeatured)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="section-spacing bg-slate-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mb-3">
            Shop by Category
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore our diverse range of toy collections curated for every age and interest
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <CollectionCardGrid collection={collection} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
