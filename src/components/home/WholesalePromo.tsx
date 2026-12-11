'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, ArrowRight, Package, Truck, Percent, ShieldCheck } from 'lucide-react';

export const WholesalePromo: React.FC = () => {
  const highlights = [
    {
      icon: Percent,
      title: 'Tiered Bulk Rates',
      subtitle: 'Factory direct savings',
    },
    {
      icon: Package,
      title: 'Master Carton Lots',
      subtitle: 'Sealed standard packs',
    },
    {
      icon: Truck,
      title: 'Nationwide Freight',
      subtitle: 'All major cities & hubs',
    },
    {
      icon: ShieldCheck,
      title: 'Guaranteed Quality',
      subtitle: 'Consistent materials',
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-warm-400 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="rounded-3xl bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-hover"
        >
          {/* Animated drifting ambient gradient shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-float-slow" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-sage-400/10 rounded-full blur-3xl pointer-events-none animate-float-reverse" />

          <div className="max-w-2xl relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-800/90 text-sage-300 text-xs font-semibold mb-6 border border-forest-700/60 shadow-xs"
            >
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>B2B Commercial & Distribution Partner</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight mb-4">
              Looking for Wholesale Supply?
            </h2>

            <p className="text-sm sm:text-base text-forest-100 mb-8 leading-relaxed">
              Explore our product range and connect with us for bulk purchasing and wholesale enquiries. We supply supermarkets, wholesalers, department stores, and institutional buyers across Pakistan with reliable volume supply.
            </p>

            {/* Wholesale Highlights with Staggered Entrance and Hover Elevation */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + idx * 0.08, duration: 0.5 }}
                    whileHover={{ y: -4, scale: 1.03 }}
                    className="group p-4 rounded-2xl bg-forest-800/60 border border-forest-700/60 hover:bg-forest-800 hover:border-emerald-500/40 transition-all duration-300 shadow-xs sheen-overlay overflow-hidden"
                  >
                    <Icon className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform mb-2" />
                    <div className="text-xs font-bold text-white group-hover:text-emerald-200 transition-colors">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-forest-200">{item.subtitle}</div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="inline-block"
            >
              <Link
                href="/wholesale"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#82A88B] hover:bg-[#72987a] text-charcoal-900 rounded-2xl text-xs sm:text-sm font-bold shadow-premium transition-all duration-200"
              >
                <span>Explore Wholesale & Request Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
