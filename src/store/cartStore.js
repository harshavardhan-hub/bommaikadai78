import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      // Add item to cart
      addItem: (product, quantity = 1, variant = null) => {
        const items = get().items;
        const existingItemIndex = items.findIndex(
          (item) =>
            item.id === product.id &&
            (variant ? item.variant?.id === variant?.id : !item.variant)
        );

        if (existingItemIndex > -1) {
          // Update quantity if item exists
          const updatedItems = [...items];
          updatedItems[existingItemIndex].quantity += quantity;
          set({ items: updatedItems });
          toast.success('Cart updated!');
        } else {
          // Add new item
          set({
            items: [
              ...items,
              {
                ...product,
                quantity,
                variant,
                addedAt: new Date().toISOString(),
              },
            ],
          });
          toast.success('Added to cart!');
        }
      },

      // Remove item from cart
      removeItem: (productId, variantId = null) => {
        set({
          items: get().items.filter(
            (item) =>
              !(
                item.id === productId &&
                (variantId ? item.variant?.id === variantId : !item.variant)
              )
          ),
        });
        toast.success('Removed from cart');
      },

      // Update item quantity
      updateQuantity: (productId, quantity, variantId = null) => {
        if (quantity < 1) {
          get().removeItem(productId, variantId);
          return;
        }

        const items = get().items;
        const updatedItems = items.map((item) => {
          if (
            item.id === productId &&
            (variantId ? item.variant?.id === variantId : !item.variant)
          ) {
            return { ...item, quantity };
          }
          return item;
        });

        set({ items: updatedItems });
      },

      // Clear cart
      clearCart: () => {
        set({ items: [] });
        toast.success('Cart cleared');
      },

      // Get cart total
      getTotal: () => {
        return get().items.reduce((total, item) => {
          const price = item.isFlashSale && item.flashSalePrice 
            ? item.flashSalePrice 
            : item.price;
          return total + price * item.quantity;
        }, 0);
      },

      // Get cart count
      getCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },

      // Get savings
      getSavings: () => {
        return get().items.reduce((savings, item) => {
          const originalPrice = item.comparePrice || item.price;
          const currentPrice = item.isFlashSale && item.flashSalePrice 
            ? item.flashSalePrice 
            : item.price;
          return savings + (originalPrice - currentPrice) * item.quantity;
        }, 0);
      },

      // Check if item is in cart
      isInCart: (productId, variantId = null) => {
        return get().items.some(
          (item) =>
            item.id === productId &&
            (variantId ? item.variant?.id === variantId : true)
        );
      },
    }),
    {
      name: 'bommaikadai-cart',
      version: 1,
    }
  )
);
