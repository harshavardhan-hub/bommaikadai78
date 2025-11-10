import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GitCompare, X, ShoppingCart } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import { Button } from '@components/common/Button';
import { Price } from '@components/common/Price';
import { Rating } from '@components/common/Rating';
import { EmptyState } from '@components/common/EmptyState';
import { useCompareStore } from '@store/compareStore';
import { useCartStore } from '@store/cartStore';

export const Compare = () => {
  const { items, removeItem, clearCompare } = useCompareStore();
  const addToCart = useCartStore((state) => state.addItem);

  useSEO({
    title: 'Compare Products',
    description: 'Compare features and prices of your favorite products.',
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <EmptyState
          icon={GitCompare}
          title="No Products to Compare"
          description="Add products to compare their features and prices!"
          actionLabel="Browse Products"
          onAction={() => (window.location.href = '/products')}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-custom py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <h1 className="font-heading font-bold text-3xl text-slate-900 mb-2">
              Compare Products
            </h1>
            <p className="text-slate-600">
              Comparing {items.length} product{items.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={clearCompare}
            className="text-red-500 hover:text-red-600 font-medium transition-colors"
          >
            Clear All
          </button>
        </motion.div>

        <div className="bg-white rounded-xl shadow-soft overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-4 text-left font-semibold text-slate-900 sticky left-0 bg-white z-10">
                  Feature
                </th>
                {items.map((item) => (
                  <th key={item.id} className="p-4 min-w-[250px]">
                    <div className="relative">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <Link
                        to={`/products/${item.slug}`}
                        className="font-semibold text-slate-900 hover:text-red-500 transition-colors line-clamp-2"
                      >
                        {item.name}
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <td className="p-4 font-semibold sticky left-0 bg-white">Price</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4">
                    <Price
                      price={item.price}
                      comparePrice={item.comparePrice}
                      size="md"
                      showBadge={true}
                    />
                  </td>
                ))}
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-4 font-semibold sticky left-0 bg-white">Rating</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4">
                    <Rating rating={item.rating} reviews={item.reviews} size="sm" />
                  </td>
                ))}
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-4 font-semibold sticky left-0 bg-white">Category</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4 text-slate-600">
                    {item.category}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-4 font-semibold sticky left-0 bg-white">Age Range</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4 text-slate-600">
                    {item.ageRange}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-4 font-semibold sticky left-0 bg-white">Availability</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                        item.inStock
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {item.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold sticky left-0 bg-white">Action</td>
                {items.map((item) => (
                  <td key={item.id} className="p-4">
                    <Button
                      onClick={() => addToCart(item)}
                      icon={ShoppingCart}
                      size="sm"
                      fullWidth
                      disabled={!item.inStock}
                    >
                      Add to Cart
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
