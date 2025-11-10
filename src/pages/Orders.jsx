import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import { EmptyState } from '@components/common/EmptyState';

export const Orders = () => {
  useSEO({
    title: 'My Orders',
    description: 'Track and manage your orders',
  });

  // Mock: No orders for now
  const orders = [];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-custom py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="font-heading font-bold text-3xl text-slate-900 mb-2">My Orders</h1>
          <p className="text-slate-600">Track and manage your orders</p>
        </motion.div>

        {orders.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No Orders Yet"
            description="Start shopping to see your orders here"
            actionLabel="Start Shopping"
            onAction={() => (window.location.href = '/products')}
          />
        ) : (
          <div className="space-y-4">
            {/* Orders will be displayed here */}
          </div>
        )}
      </div>
    </div>
  );
};
