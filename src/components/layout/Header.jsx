import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  GitCompare,
} from 'lucide-react';
import { useCartStore } from '@store/cartStore';
import { useWishlistStore } from '@store/wishlistStore';
import { useCompareStore } from '@store/compareStore';
import { useUIStore } from '@store/uiStore';
import { MegaMenu } from './MegaMenu';
import clsx from 'clsx';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const cartCount = useCartStore((state) => state.getCount());
  const wishlistCount = useWishlistStore((state) => state.getCount());
  const compareCount = useCompareStore((state) => state.getCount());
  const { isMobileMenuOpen, toggleMobileMenu } = useUIStore();

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        className={clsx(
          'sticky top-0 z-40 transition-all duration-300',
          isScrolled
            ? 'glassy shadow-md'
            : 'bg-white'
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between py-4 gap-4">
            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src="https://res.cloudinary.com/drit9nkha/image/upload/v1762738825/Bommaikadai_Logo-1_1_ddb0aa08-0485-49b2-89e0-3871c4f86a25_tnwsic.avif"
                alt="Bommaikadai78"
                className="h-10 w-auto"
              />
              <div className="hidden sm:block">
                <h1 className="font-heading font-bold text-xl text-slate-900">
                  Bommaikadai78
                </h1>
                <p className="text-xs text-slate-600">Toys that Spark Joy!</p>
              </div>
            </Link>

            {/* Search Bar - Desktop */}
            <form
              onSubmit={handleSearch}
              className="hidden lg:flex flex-1 max-w-xl"
            >
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for toys..."
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              </div>
            </form>

            {/* Action Icons */}
            <div className="flex items-center gap-2">
              {/* Search - Mobile */}
              <button
                onClick={() => navigate('/search')}
                className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Compare */}
              <Link
                to="/compare"
                className="hidden md:flex relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Compare products"
              >
                <GitCompare className="h-5 w-5" />
                {compareCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {compareCount}
                  </span>
                )}
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Shopping cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Link>

              {/* User Account */}
              <Link
                to="/account"
                className="hidden sm:flex p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Account"
              >
                <User className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <MegaMenu />
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMobileMenu}
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-white z-40 overflow-y-auto lg:hidden shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading font-bold text-xl">Menu</h2>
                  <button
                    onClick={toggleMobileMenu}
                    className="p-2 hover:bg-slate-100 rounded-lg"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <nav className="space-y-1">
                  <MobileNavLink to="/" onClick={toggleMobileMenu}>
                    Home
                  </MobileNavLink>
                  <MobileNavLink to="/collections" onClick={toggleMobileMenu}>
                    All Collections
                  </MobileNavLink>
                  <MobileNavLink to="/products" onClick={toggleMobileMenu}>
                    All Products
                  </MobileNavLink>
                  <MobileNavLink to="/about" onClick={toggleMobileMenu}>
                    About Us
                  </MobileNavLink>
                  <MobileNavLink to="/contact" onClick={toggleMobileMenu}>
                    Contact
                  </MobileNavLink>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const MobileNavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block px-4 py-3 rounded-lg hover:bg-slate-100 font-medium transition-colors"
  >
    {children}
  </Link>
);
