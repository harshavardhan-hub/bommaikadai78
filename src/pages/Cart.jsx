import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import { Button } from '@components/common/Button';
import { Price } from '@components/common/Price';
import { Quantity } from '@components/common/Quantity';
import { EmptyState } from '@components/common/EmptyState';
import { useCartStore } from '@store/cartStore';
import { formatINR } from '@utils/currency';

export const Cart = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, getTotal, getSavings, clearCart } = useCartStore();

  useSEO({
    title: 'Shopping Cart',
    description: 'Review your cart and proceed to checkout.',
  });

  const total = getTotal();
  const savings = getSavings();
  const shipping = total >= 999 ? 0 : 99;
  const finalTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <EmptyState
          icon={ShoppingBag}
          title="Your Cart is Empty"
          description="Add some amazing toys to get started!"
          actionLabel="Continue Shopping"
          onAction={() => navigate('/products')}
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
          className="mb-6"
        >
          <h1 className="font-heading font-bold text-3xl text-slate-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-slate-600">{items.length} items in your cart</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={`${item.id}-${item.variant?.id || 'default'}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-4 shadow-soft"
              >
                <div className="flex gap-4">
                  {/* Product Image */}
                  <Link
                    to={`/products/${item.slug}`}
                    className="flex-shrink-0 w-24 h-24 bg-slate-100 rounded-lg overflow-hidden"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.slug}`}
                      className="font-semibold text-slate-900 hover:text-red-500 transition-colors line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    
                    {item.variant && (
                      <p className="text-sm text-slate-600 mt-1">
                        Color: {item.variant.name}
                      </p>
                    )}

                    <div className="mt-2">
                      <Price
                        price={item.price}
                        flashSalePrice={item.isFlashSale ? item.flashSalePrice : null}
                        size="sm"
                        showBadge={false}
                      />
                    </div>

                    {/* Quantity & Remove */}
                    <div className="flex items-center gap-4 mt-3">
                      <Quantity
                        value={item.quantity}
                        onChange={(newQty) =>
                          updateQuantity(item.id, newQty, item.variant?.id)
                        }
                        max={item.stockCount || 99}
                        size="sm"
                      />
                      
                      <button
                        onClick={() => removeItem(item.id, item.variant?.id)}
                        className="text-red-500 hover:text-red-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="text-right">
                    <p className="font-bold text-lg text-slate-900">
                      {formatINR(
                        (item.isFlashSale && item.flashSalePrice
                          ? item.flashSalePrice
                          : item.price) * item.quantity
                      )}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Clear Cart Button */}
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-medium transition-colors"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-soft sticky top-24"
            >
              <h2 className="font-heading font-bold text-xl mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatINR(total)}</span>
                </div>

                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Savings</span>
                    <span className="font-semibold">-{formatINR(savings)}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : formatINR(shipping)}
                  </span>
                </div>

                {total < 999 && (
                  <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded">
                    Add {formatINR(999 - total)} more for free shipping!
                  </p>
                )}
              </div>

              <div className="border-t border-slate-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-slate-900">
                    {formatINR(finalTotal)}
                  </span>
                </div>
              </div>

              <Button
                onClick={() => navigate('/checkout')}
                icon={ArrowRight}
                iconPosition="right"
                fullWidth
                size="lg"
              >
                Proceed to Checkout
              </Button>

              <Link
                to="/products"
                className="block text-center mt-4 text-red-500 font-medium hover:text-red-600 transition-colors"
              >
                Continue Shopping
              </Link>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-slate-200 space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>7-day easy returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>100% authentic products</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
