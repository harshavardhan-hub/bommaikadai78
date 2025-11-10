import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

const MAX_COMPARE_ITEMS = 4;

export const useCompareStore = create(
  persist(
    (set, get) => ({
      items: [],

      // Add item to compare
      addItem: (product) => {
        const items = get().items;

        // Check if already in compare
        const exists = items.some((item) => item.id === product.id);
        if (exists) {
          toast.error('Already in compare list');
          return;
        }

        // Check max limit
        if (items.length >= MAX_COMPARE_ITEMS) {
          toast.error(`You can compare up to ${MAX_COMPARE_ITEMS} products`);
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
        toast.success('Added to compare!');
      },

      // Remove item from compare
      removeItem: (productId) => {
        set({
          items: get().items.filter((item) => item.id !== productId),
        });
        toast.success('Removed from compare');
      },

      // Toggle item in compare
      toggleItem: (product) => {
        const isInCompare = get().isInCompare(product.id);
        if (isInCompare) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      // Clear compare list
      clearCompare: () => {
        set({ items: [] });
        toast.success('Compare list cleared');
      },

      // Check if item is in compare
      isInCompare: (productId) => {
        return get().items.some((item) => item.id === productId);
      },

      // Get compare count
      getCount: () => {
        return get().items.length;
      },

      // Check if can add more items
      canAddMore: () => {
        return get().items.length < MAX_COMPARE_ITEMS;
      },
    }),
    {
      name: 'bommaikadai-compare',
      version: 1,
    }
  )
);
