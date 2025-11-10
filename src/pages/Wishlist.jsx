import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import { Button } from '@components/common/Button';
import { Price } from '@components/common/Price';
import { EmptyState } from '@components/common/EmptyState';
import { useWishlistStore } from '@store/wishlistStore';
import { useCartStore } from '@store/cartStore';

export const Wishlist = () => {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addItem);

  useSEO({
    title: 'My Wishlist',
    description: 'View and manage your favorite products.',
  });

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <EmptyState
          icon={Heart}
          title="Your Wishlist is Empty"
          description="Save your favorite items to buy them later!"
          actionLabel="Start Shopping"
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
              My Wishlist
            </h1>
            <p className="text-slate-600">{items.length} items saved</p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-red-500 hover:text-red-600 font-medium transition-colors"
            >
              Clear All
            </button>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-soft overflow-hidden group"
            >
              <Link to={`/products/${item.slug}`} className="block">
                <div className="relative pb-[100%] overflow-hidden bg-slate-100">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      removeItem(item.id);
                    }}
                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-red-500 hover:text-white transition-colors z-10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Link>

              <div className="p-4">
                <Link to={`/products/${item.slug}`}>
                  <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 hover:text-red-500 transition-colors">
                    {item.name}
                  </h3>
                </Link>

                <Price
                  price={item.price}
                  comparePrice={item.comparePrice}
                  size="sm"
                  showBadge={false}
                  className="mb-3"
                />

                <Button
                  onClick={() => handleAddToCart(item)}
                  icon={ShoppingCart}
                  size="sm"
                  fullWidth
                >
                  Add to Cart
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
