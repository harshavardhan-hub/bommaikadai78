import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      // Add item to wishlist
      addItem: (product) => {
        const items = get().items;
        const exists = items.some((item) => item.id === product.id);

        if (exists) {
          toast.error('Already in wishlist');
          return;
        }

        set({
          items: [
            ...items,
            {
              ...product,
              addedAt: new Date().toISOString(),
            },
          ],
        });
        toast.success('Added to wishlist!');
      },

      // Remove item from wishlist
      removeItem: (productId) => {
        set({
          items: get().items.filter((item) => item.id !== productId),
        });
        toast.success('Removed from wishlist');
      },

      // Toggle item in wishlist
      toggleItem: (product) => {
        const isInWishlist = get().isInWishlist(product.id);
        if (isInWishlist) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      // Clear wishlist
      clearWishlist: () => {
        set({ items: [] });
        toast.success('Wishlist cleared');
      },

      // Check if item is in wishlist
      isInWishlist: (productId) => {
        return get().items.some((item) => item.id === productId);
      },

      // Get wishlist count
      getCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'bommaikadai-wishlist',
      version: 1,
    }
  )
);
