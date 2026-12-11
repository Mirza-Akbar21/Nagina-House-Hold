'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Building2, PackageCheck, Headphones } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const benefits = [
    {
      icon: ShieldCheck,
      title: 'Quality Products',
      desc: 'Crafted with premium virgin polymers, stainless components & strict quality control.',
    },
    {
      icon: Building2,
      title: 'Wholesale Availability',
      desc: 'Container, carton & volume supply for commercial businesses, supermarkets & distributors.',
    },
    {
      icon: PackageCheck,
      title: 'Wide Product Range',
      desc: 'Over 76+ specialized household, kitchen, sanitary and cleaning tools.',
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      desc: 'Dedicated phone, WhatsApp, and email assistance for B2B & wholesale bulk orders.',
    },
  ];

  return (
    <section className="py-12 bg-white border-b border-warm-400 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-warm-100/80 border border-transparent hover:border-warm-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 border border-forest-100 flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-110 group-hover:bg-forest-900 group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-charcoal-900 mb-1 group-hover:text-forest-900 transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-xs text-charcoal-500 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
