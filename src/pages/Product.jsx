import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Heart,
  Share2,
  ShoppingCart,
  Truck,
  Shield,
  RefreshCw,
  GitCompare,
  Star,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, Navigation } from 'swiper/modules';
import { useSEO } from '@hooks/useSEO';
import { Button } from '@components/common/Button';
import { Price } from '@components/common/Price';
import { Rating } from '@components/common/Rating';
import { Quantity } from '@components/common/Quantity';
import { Badge } from '@components/common/Badge';
import { useCartStore } from '@store/cartStore';
import { useWishlistStore } from '@store/wishlistStore';
import { useCompareStore } from '@store/compareStore';
import { getProductBySlug } from '@utils/slug';
import { getEffectivePrice } from '@utils/discount';
import productsData from '@data/products.json';
import toast from 'react-hot-toast';
import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/navigation';

export const Product = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(productsData.products, slug);

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const addToCart = useCartStore((state) => state.addItem);
  const { toggleItem: toggleWishlist, isInWishlist } = useWishlistStore();
  const { toggleItem: toggleCompare, isInCompare } = useCompareStore();

  useSEO({
    title: product?.name || 'Product',
    description: product?.description || '',
    image: product?.images?.[0],
  });

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
          <p className="text-slate-600 mb-4">The product you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/products')}>Browse Products</Button>
        </div>
      </div>
    );
  }

  const isOutOfStock = !product.inStock || product.stockCount === 0;
  const isLowStock = product.inStock && product.stockCount <= 10;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    navigate('/cart');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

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
            <Link to={`/collections/${product.collection}`} className="hover:text-red-500 transition-colors">
              {product.category}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-slate-900 font-medium line-clamp-1">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image Slider */}
            <div className="bg-white rounded-xl shadow-soft overflow-hidden">
              <Swiper
                modules={[Thumbs, Navigation]}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                navigation
                className="aspect-square"
              >
                {product.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={image}
                      alt={`${product.name} - ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Thumbnail Slider */}
            <Swiper
              modules={[Thumbs]}
              onSwiper={setThumbsSwiper}
              spaceBetween={12}
              slidesPerView={4}
              watchSlidesProgress
              className="thumbs-swiper"
            >
              {product.images.map((image, index) => (
                <SwiperSlide key={index} className="cursor-pointer">
                  <div className="aspect-square bg-white rounded-lg overflow-hidden border-2 border-transparent hover:border-red-500 transition">
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              {product.badges?.map((badge) => (
                <Badge key={badge} variant={badge.toLowerCase()}>
                  {badge}
                </Badge>
              ))}
              {isOutOfStock && <Badge variant="soldOut">Sold Out</Badge>}
              {isLowStock && !isOutOfStock && (
                <Badge variant="warning">Only {product.stockCount} left!</Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-slate-900">
              {product.name}
            </h1>

            {/* Rating */}
            <Rating rating={product.rating} reviews={product.reviews} size="lg" />

            {/* Price */}
            <Price
              price={product.price}
              comparePrice={product.comparePrice}
              flashSalePrice={product.isFlashSale ? product.flashSalePrice : null}
              size="xl"
              showBadge={true}
            />

            {/* Description */}
            <p className="text-slate-600 leading-relaxed">{product.description}</p>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <label className="block font-semibold text-slate-900 mb-3">
                  Select Color
                </label>
                <div className="flex items-center gap-3">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      disabled={!variant.available}
                      className={`px-4 py-2 rounded-lg border-2 font-medium transition ${
                        selectedVariant?.id === variant.id
                          ? 'border-red-500 bg-red-50 text-red-600'
                          : variant.available
                          ? 'border-slate-300 hover:border-slate-400'
                          : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block font-semibold text-slate-900 mb-3">Quantity</label>
              <Quantity
                value={quantity}
                onChange={setQuantity}
                max={product.stockCount || 99}
                size="lg"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                icon={ShoppingCart}
                fullWidth
                size="lg"
              >
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </Button>
              <Button
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                variant="secondary"
                fullWidth
                size="lg"
              >
                Buy Now
              </Button>
            </div>

            {/* Additional Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => toggleWishlist(product)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 hover:border-red-500 hover:text-red-500 transition"
              >
                <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-current text-red-500' : ''}`} />
                <span className="font-medium">Wishlist</span>
              </button>
              <button
                onClick={() => toggleCompare(product)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 hover:border-amber-500 hover:text-amber-500 transition"
              >
                <GitCompare className={`h-5 w-5 ${isInCompare(product.id) ? 'fill-current text-amber-500' : ''}`} />
                <span className="font-medium">Compare</span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 hover:border-blue-500 hover:text-blue-500 transition"
              >
                <Share2 className="h-5 w-5" />
                <span className="font-medium">Share</span>
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Truck className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Free Shipping</p>
                  <p className="text-xs text-slate-600">On orders over ₹999</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Secure Payment</p>
                  <p className="text-xs text-slate-600">100% secure</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <RefreshCw className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">7-Day Returns</p>
                  <p className="text-xs text-slate-600">Easy returns</p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="bg-slate-100 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">SKU:</span>
                <span className="font-medium">{product.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Category:</span>
                <span className="font-medium">{product.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Age Range:</span>
                <span className="font-medium">{product.ageRange}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Tags:</span>
                <span className="font-medium">{product.tags.join(', ')}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
