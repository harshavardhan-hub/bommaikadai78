import { motion } from 'framer-motion';
import { useSEO } from '@hooks/useSEO';
import { CollectionCard } from '@components/cards/CollectionCard';
import collectionsData from '@data/collections.json';

export const Collections = () => {
  useSEO({
    title: 'All Collections',
    description: 'Browse our complete range of toy collections for every age and interest.',
  });

  const collections = collectionsData.collections.sort((a, b) => a.order - b.order);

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
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              Toy Collections
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Explore our curated collections designed to inspire creativity, learning, and endless fun
            </p>
          </motion.div>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <CollectionCard collection={collection} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
