import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { getCollectionProductCount } from '@utils/collections';
import clsx from 'clsx';

export const CollectionCard = ({ collection, className = '' }) => {
  const IconComponent = Icons[collection.icon] || Icons.Package;
  const productCount = getCollectionProductCount(collection.handle);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className={clsx('card overflow-hidden group bg-white', className)}
    >
      <Link to={`/collections/${collection.handle}`} className="block">
        {/* Image Container */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-100">
          <img
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            style={{ display: 'block' }}
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Icon */}
          <div className="absolute top-4 left-4 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg z-10">
            <IconComponent className="h-6 w-6 text-red-500" />
          </div>

          {/* Product Count */}
          <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-slate-700 z-10">
            {productCount} {productCount === 1 ? 'item' : 'items'}
          </div>

          {/* Hover CTA */}
          <div className="absolute inset-x-0 bottom-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
            <div className="flex items-center justify-center gap-2 text-white font-semibold">
              <span>Shop Now</span>
              <ArrowRight className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Collection Info */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-red-500 transition-colors">
            {collection.name}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2">
            {collection.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

// Grid Collection Card (Alternative Compact Design)
export const CollectionCardGrid = ({ collection, className = '' }) => {
  const IconComponent = Icons[collection.icon] || Icons.Package;
  const productCount = getCollectionProductCount(collection.handle);

  return (
    <Link
      to={`/collections/${collection.handle}`}
      className={clsx('block', className)}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative h-48 rounded-xl overflow-hidden group cursor-pointer"
      >
        {/* Background Image */}
        <img
          src={collection.image}
          alt={collection.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          style={{ display: 'block' }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
          <div className="mb-2">
            <IconComponent className="h-8 w-8 text-white" />
          </div>
          <h3 className="font-bold text-xl text-white mb-1">
            {collection.name}
          </h3>
          <p className="text-sm text-white/90">
            {productCount} {productCount === 1 ? 'product' : 'products'}
          </p>
        </div>

        {/* Hover Arrow */}
        <div className="absolute top-4 right-4 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <ArrowRight className="h-5 w-5 text-red-500" />
        </div>
      </motion.div>
    </Link>
  );
};
