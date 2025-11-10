import { useState, useMemo } from 'react';
import { useQuery } from '@hooks/useQuery';
import { motion } from 'framer-motion';
import { Search as SearchIcon } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import { ProductCard } from '@components/cards/ProductCard';
import { EmptyState } from '@components/common/EmptyState';
import productsData from '@data/products.json';

export const Search = () => {
  const query = useQuery();
  const initialQuery = query.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  useSEO({
    title: `Search: ${searchQuery || 'Products'}`,
    description: 'Search for your favorite toys',
  });

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const lowerQuery = searchQuery.toLowerCase();
    return productsData.products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="container-custom py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-heading font-bold text-3xl text-slate-900 mb-4">
              Search Products
            </h1>
            <div className="relative max-w-2xl">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for toys, games, puzzles..."
                className="w-full pl-12 pr-4 py-4 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-lg"
                autoFocus
              />
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-8">
        {searchQuery.trim() ? (
          <>
            <p className="text-slate-600 mb-6">
              {searchResults.length > 0
                ? `Found ${searchResults.length} result${searchResults.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : `No results found for "${searchQuery}"`}
            </p>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {searchResults.map((product, index) => (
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
                icon={SearchIcon}
                title="No Products Found"
                description="Try different keywords or browse our collections"
                actionLabel="Browse Collections"
                onAction={() => (window.location.href = '/collections')}
              />
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <SearchIcon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600">Enter a search term to find products</p>
          </div>
        )}
      </div>
    </div>
  );
};
