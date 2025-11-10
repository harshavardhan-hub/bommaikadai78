import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, Phone } from 'lucide-react';
import { useUIStore } from '@store/uiStore';

export const AnnouncementBar = () => {
  const { showAnnouncementBar, hideAnnouncementBar } = useUIStore();

  if (!showAnnouncementBar) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="bg-red-500 text-white"
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="flex items-center justify-center gap-2 sm:gap-8 py-2 sm:py-2.5 relative">
            {/* Free Shipping */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Truck className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="text-[10px] sm:text-sm font-medium whitespace-nowrap">
                <span className="sm:hidden">Free Shipping ₹999+</span>
                <span className="hidden sm:inline">Free Shipping on Orders ₹999+</span>
              </span>
            </div>

            {/* Divider */}
            <div className="h-3 sm:h-4 w-px bg-white/30" />

            {/* Phone */}
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1 sm:gap-2 hover:opacity-90 transition-opacity"
            >
              <Phone className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="text-[10px] sm:text-sm font-medium whitespace-nowrap">
                <span className="sm:hidden">+91 98765 43210</span>
                <span className="hidden sm:inline">Call: +91 98765 43210</span>
              </span>
            </a>

            {/* Close Button - Absolute positioned on the right */}
            <button
              onClick={hideAnnouncementBar}
              className="absolute right-2 sm:right-4 p-0.5 sm:p-1 hover:bg-white/10 rounded-full transition-colors flex-shrink-0"
              aria-label="Close announcement"
            >
              <X className="h-3 w-3 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
