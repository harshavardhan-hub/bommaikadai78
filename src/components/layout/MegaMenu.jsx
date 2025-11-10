import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import collectionsData from '@data/collections.json';

export const MegaMenu = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const collections = collectionsData.collections.filter((c) => c.isFeatured);

  return (
    <nav className="hidden lg:block border-t border-slate-200">
      <ul className="flex items-center gap-1 py-3">
        <li>
          <Link
            to="/"
            className="px-4 py-2 rounded-lg hover:bg-slate-100 font-medium transition-colors"
          >
            Home
          </Link>
        </li>

        {/* Collections Dropdown */}
        <li
          onMouseEnter={() => setActiveMenu('collections')}
          onMouseLeave={() => setActiveMenu(null)}
          className="relative"
        >
          <button className="flex items-center gap-1 px-4 py-2 rounded-lg hover:bg-slate-100 font-medium transition-colors">
            Collections
            <ChevronDown className="h-4 w-4" />
          </button>

          <AnimatePresence>
            {activeMenu === 'collections' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 mt-2 w-[600px] bg-white rounded-xl shadow-hover border border-slate-200 p-6 z-50"
              >
                <div className="grid grid-cols-2 gap-4">
                  {collections.map((collection) => (
                    <Link
                      key={collection.id}
                      to={`/collections/${collection.handle}`}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                    >
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 group-hover:text-red-500 transition-colors">
                          {collection.name}
                        </h3>
                        <p className="text-sm text-slate-600 line-clamp-1">
                          {collection.description}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {collection.productCount} products
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200">
                  <Link
                    to="/collections"
                    className="text-red-500 font-semibold hover:text-red-600 transition-colors"
                  >
                    View All Collections →
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </li>

        <li>
          <Link
            to="/products"
            className="px-4 py-2 rounded-lg hover:bg-slate-100 font-medium transition-colors"
          >
            All Products
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className="px-4 py-2 rounded-lg hover:bg-slate-100 font-medium transition-colors"
          >
            About Us
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="px-4 py-2 rounded-lg hover:bg-slate-100 font-medium transition-colors"
          >
            Contact
          </Link>
        </li>

        {/* Flash Sale Badge */}
        <li className="ml-auto">
          <Link
            to="/flash-sale"
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-glow transition-all flex items-center gap-2"
          >
            <span className="animate-pulse">🔥</span>
            Flash Sale
          </Link>
        </li>
      </ul>
    </nav>
  );
};
