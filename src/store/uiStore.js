import { create } from 'zustand';

export const useUIStore = create((set) => ({
  // Mobile menu state
  isMobileMenuOpen: false,
  setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  // Search modal state
  isSearchOpen: false,
  setSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),

  // Cart sidebar state
  isCartOpen: false,
  setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  // Filters sidebar state (mobile)
  isFiltersOpen: false,
  setFiltersOpen: (isOpen) => set({ isFiltersOpen: isOpen }),
  toggleFilters: () =>
    set((state) => ({ isFiltersOpen: !state.isFiltersOpen })),

  // Loading state
  isLoading: false,
  setLoading: (isLoading) => set({ isLoading }),

  // Active collection filter
  activeCollection: null,
  setActiveCollection: (collection) => set({ activeCollection: collection }),

  // Product quick view
  quickViewProduct: null,
  setQuickViewProduct: (product) => set({ quickViewProduct: product }),
  closeQuickView: () => set({ quickViewProduct: null }),

  // Announcement bar visibility
  showAnnouncementBar: true,
  hideAnnouncementBar: () => set({ showAnnouncementBar: false }),

  // Flash sale active state
  isFlashSaleActive: true,
  setFlashSaleActive: (isActive) => set({ isFlashSaleActive: isActive }),
}));
