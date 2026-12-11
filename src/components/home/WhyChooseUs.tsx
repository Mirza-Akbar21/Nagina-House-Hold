'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles, Building, HeadphonesIcon } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Layers,
      title: 'Diverse Product Collection',
      description:
        'With over 100+ precision-engineered items spanning culinary tools, heavy-duty floor wipers, sanitary WC brushes, and laundry drying accessories, we provide complete household solutions under one roof.',
    },
    {
      icon: Sparkles,
      title: 'Practical Everyday Products',
      description:
        'Every item is developed around ergonomic human comfort, high resilience against daily wear and tear, and genuine household problem solving.',
    },
    {
      icon: Building,
      title: 'Flexible Bulk Purchasing',
      description:
        'Whether you are an institutional buyer, a commercial business restocking bulk inventory, or a regional distributor, we cater seamlessly to your wholesale supply requirements.',
    },
    {
      icon: HeadphonesIcon,
      title: 'Dedicated Customer Support',
      description:
        'Our knowledgeable support team is available six days a week to assist with order tracking, product specifications, bulk quotations, and seamless replacements.',
    },
  ];

  return (
    <section className="py-20 bg-warm-100/60 border-b border-warm-400 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-2">
            The Top One Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal-900 tracking-tight mb-4">
            Why Choose Top One Nagina
          </h2>
          <p className="text-sm text-charcoal-600 leading-relaxed">
            Founded with the motto <em>&quot;For Those Who Ask Quality&quot;</em>, we merge thoughtful design with dependable manufacturing to deliver household products you can rely on day after day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group bg-white rounded-3xl p-8 border border-warm-400/90 shadow-subtle hover:shadow-[0_20px_40px_-10px_rgba(21,60,50,0.14)] hover:border-forest-900/40 transition-all duration-300 flex flex-col justify-between overflow-hidden sheen-overlay"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-forest-50 text-forest-900 flex items-center justify-center mb-6 border border-forest-100 group-hover:scale-110 group-hover:bg-forest-900 group-hover:text-white transition-all duration-300 shadow-xs">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-charcoal-900 mb-3 group-hover:text-forest-900 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-charcoal-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-warm-300 text-[11px] font-bold text-forest-800 uppercase tracking-wider flex items-center justify-between">
                  <span>0{i + 1} Pillar</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
