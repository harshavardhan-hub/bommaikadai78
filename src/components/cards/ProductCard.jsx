import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingCart } from 'lucide-react';
import { Badge } from '@components/common/Badge';
import { Price } from '@components/common/Price';
import { Rating } from '@components/common/Rating';
import { useCartStore } from '@store/cartStore';
import { useWishlistStore } from '@store/wishlistStore';
import clsx from 'clsx';

export const ProductCard = ({ product, className = '' }) => {
  const addToCart = useCartStore((state) => state.addItem);
  const { addItem: addToWishlist, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist(product);
  };

  const isOutOfStock = !product.inStock || product.stockCount === 0;
  const isLowStock = product.inStock && product.stockCount <= 10;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className={clsx('card relative group bg-white', className)}
    >
      <Link to={`/products/${product.slug}`} className="block">
        {/* Image Container - FIXED */}
        <div className="relative w-full pb-[100%] overflow-hidden bg-slate-100 rounded-t-xl">
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            style={{ display: 'block' }}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
            {product.badges?.map((badge) => (
              <Badge
                key={badge}
                variant={badge.toLowerCase()}
                size="sm"
              >
                {badge}
              </Badge>
            ))}
            {isOutOfStock && (
              <Badge variant="soldOut" size="sm">
                Sold Out
              </Badge>
            )}
          </div>

          {/* Quick Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleToggleWishlist}
              className={clsx(
                'p-2 rounded-full backdrop-blur-sm transition-colors',
                isWishlisted
                  ? 'bg-red-500 text-white'
                  : 'bg-white/90 text-slate-700 hover:bg-white'
              )}
              aria-label="Add to wishlist"
            >
              <Heart
                className="h-4 w-4"
                fill={isWishlisted ? 'currentColor' : 'none'}
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors"
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4 text-slate-700" />
            </motion.button>
          </div>

          {/* Low Stock Warning */}
          {isLowStock && !isOutOfStock && (
            <div className="absolute bottom-3 left-3 right-3 z-10">
              <div className="bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded text-center">
                Only {product.stockCount} left!
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
            {product.category}
          </p>

          {/* Product Name */}
          <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 hover:text-red-500 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {product.rating && (
            <Rating
              rating={product.rating}
              reviews={product.reviews}
              size="sm"
              className="mb-3"
            />
          )}

          {/* Price */}
          <Price
            price={product.price}
            comparePrice={product.comparePrice}
            flashSalePrice={product.isFlashSale ? product.flashSalePrice : null}
            size="md"
            showBadge={true}
            className="mb-3"
          />

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={clsx(
              'w-full py-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2',
              isOutOfStock
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-red-500 text-white hover:bg-red-600'
            )}
          >
            <ShoppingCart className="h-4 w-4" />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </motion.button>
        </div>
      </Link>
    </motion.div>
  );
};
