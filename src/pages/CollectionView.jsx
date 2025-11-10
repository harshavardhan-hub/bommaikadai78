import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, SlidersHorizontal } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import { ProductCard } from '@components/cards/ProductCard';
import { EmptyState } from '@components/common/EmptyState';
import { getCollectionByHandle } from '@utils/slug';
import { getProductsByCollection } from '@utils/collections';
import collectionsData from '@data/collections.json';

export const CollectionView = () => {
  const { handle } = useParams();
  const collection = getCollectionByHandle(collectionsData.collections, handle);
  
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  useSEO({
    title: collection?.name || 'Collection',
    description: collection?.description || '',
  });

  // Get products in this collection
  const collectionProducts = useMemo(() => {
    let products = getProductsByCollection(handle);

    // Apply price filter
    products = products.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sort products
    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // Featured (default order)
        break;
    }

    return products;
  }, [handle, sortBy, priceRange]);

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <EmptyState
          title="Collection Not Found"
          description="The collection you're looking for doesn't exist."
          actionLabel="Browse Collections"
          onAction={() => window.location.href = '/collections'}
        />
      </div>
    );
  }

  const totalProducts = getProductsByCollection(handle).length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="container-custom py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Link to="/" className="hover:text-red-500 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/collections" className="hover:text-red-500 transition-colors">
              Collections
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-slate-900 font-medium">{collection.name}</span>
          </div>
        </div>
      </div>

      {/* Collection Header */}
      <div className="bg-white">
        <div className="container-custom py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-8 items-start"
          >
            <img
              src={collection.image}
              alt={collection.name}
              className="w-full md:w-64 h-64 object-cover rounded-xl shadow-soft"
            />
            <div className="flex-1">
              <h1 className="font-heading font-bold text-4xl text-slate-900 mb-3">
                {collection.name}
              </h1>
              <p className="text-slate-600 text-lg mb-4">{collection.description}</p>
              <p className="text-sm text-slate-500">
                {totalProducts} {totalProducts === 1 ? 'product' : 'products'} available
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters & Products */}
      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl p-6 shadow-soft sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal className="h-5 w-5 text-slate-600" />
                <h3 className="font-semibold text-lg">Filters</h3>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Price Range
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>₹0</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-slate-600">
                Showing <span className="font-semibold">{collectionProducts.length}</span> of {totalProducts} products
              </p>
            </div>

            {collectionProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {collectionProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No Products Found"
                description="Try adjusting your filters to see more products."
                actionLabel="Reset Filters"
                onAction={() => {
                  setSortBy('featured');
                  setPriceRange([0, 10000]);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
