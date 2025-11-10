import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '@hooks/useSEO';
import { Button } from '@components/common/Button';

export const NotFound = () => {
  useSEO({
    title: '404 - Page Not Found',
    description: 'The page you are looking for does not exist.',
  });

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl"
      >
        {/* 404 Illustration */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-8"
        >
          <div className="text-9xl md:text-[12rem] font-bold text-red-500 leading-none">
            404
          </div>
        </motion.div>

        {/* Message */}
        <h1 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mb-4">
          Oops! Page Not Found
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          The page you're looking for seems to have wandered off. Let's get you back on track!
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button icon={Home} size="lg">
              Back to Home
            </Button>
          </Link>
          <Link to="/search">
            <Button icon={Search} variant="secondary" size="lg">
              Search Products
            </Button>
          </Link>
        </div>

        {/* Popular Links */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-600 mb-4">Popular Pages:</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link to="/collections" className="text-red-500 hover:text-red-600 font-medium">
              Collections
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/products" className="text-red-500 hover:text-red-600 font-medium">
              All Products
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/about" className="text-red-500 hover:text-red-600 font-medium">
              About Us
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/contact" className="text-red-500 hover:text-red-600 font-medium">
              Contact
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
