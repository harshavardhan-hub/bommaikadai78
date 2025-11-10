import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';
import policiesData from '@data/policies.json';

export const Policy = () => {
  const { page } = useParams();
  const policy = policiesData.policies[page];

  useSEO({
    title: policy?.title || 'Policy',
    description: `Read our ${policy?.title || 'policy'}`,
  });

  if (!policy) {
    return <Navigate to="/404" replace />;
  }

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
            <span className="text-slate-900 font-medium">{policy.title}</span>
          </div>
        </div>
      </div>

      {/* Policy Content */}
      <div className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-8 md:p-12 shadow-soft"
          >
            {/* Header */}
            <div className="mb-8 pb-8 border-b border-slate-200">
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mb-3">
                {policy.title}
              </h1>
              <p className="text-slate-600">
                Last Updated: {new Date(policy.lastUpdated).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>

            {/* Content Sections */}
            <div className="space-y-8">
              {policy.content.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="prose prose-slate max-w-none"
                >
                  <h2 className="font-heading font-semibold text-xl text-slate-900 mb-3">
                    {section.heading}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{section.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Contact Section */}
            <div className="mt-12 pt-8 border-t border-slate-200">
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-semibold text-lg text-slate-900 mb-2">
                  Have Questions?
                </h3>
                <p className="text-slate-600 mb-4">
                  If you have any questions about this policy, please don't hesitate to contact us.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-red-500 font-semibold hover:text-red-600 transition-colors"
                >
                  Contact Support
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
