import { motion } from 'framer-motion';
import { Heart, Award, Truck, Shield } from 'lucide-react';
import { useSEO } from '@hooks/useSEO';

export const About = () => {
  useSEO({
    title: 'About Us',
    description: 'Learn more about Bommaikadai78 and our mission to bring joy through toys.',
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-500 to-amber-500 text-white py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              About Bommaikadai78
            </h1>
            <p className="text-xl text-white/90">
              Bringing smiles to children through quality toys since 1978
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story Section */}
      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="font-heading font-bold text-3xl text-slate-900 mb-4">Our Story</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Founded in 1978, Bommaikadai78 has been a trusted name in the toy industry for over
              four decades. What started as a small toy shop in Chennai has grown into one of
              India's most beloved toy destinations.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              We believe that toys are more than just playthings—they're tools for learning,
              creativity, and growth. That's why we carefully curate our collection to include
              only the best educational, entertaining, and safe toys for children of all ages.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Today, we continue our legacy by bringing joy to thousands of families across India
              through our online platform, making quality toys accessible to everyone.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading font-bold text-3xl text-slate-900 mb-3">
              Why Choose Us
            </h2>
            <p className="text-slate-600">What makes us different</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Quality First',
                description: 'Only premium, safe, and certified toys for your loved ones',
              },
              {
                icon: Award,
                title: '45+ Years Trust',
                description: 'Decades of experience in bringing joy to families',
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                description: 'Quick and reliable shipping across India',
              },
              {
                icon: Shield,
                title: 'Secure Shopping',
                description: '100% secure payments and easy returns',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <value.icon className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="font-semibold text-lg text-slate-900 mb-2">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
