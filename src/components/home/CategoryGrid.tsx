'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const CategoryGrid: React.FC = () => {
  const categoryCards = [
    {
      title: 'Kitchen Accessories',
      tagline: 'Slicers, Peelers, Food Processors & Knives',
      href: '/category/kitchen-accessories',
      image: '/Final-Approve-Product-Images/Bruno-Kitchen-Master-1001.jpg',
      count: '5 Products',
    },
    {
      title: 'Cleaning Accessories',
      tagline: 'Streak-Free Window Wipers & Baby Feeder Brushes',
      href: '/category/cleaning-accessories',
      image: '/Final-Approve-Product-Images/Wiper-Spray-4500.jpg',
      count: '12 Products',
    },
    {
      title: 'Bath Accessories',
      tagline: 'Exfoliating Loofahs, Back Sticks, Belts & Soap Cases',
      href: '/category/bath-accessories',
      image: '/Final-Approve-Product-Images/Bath-Ball-12-Pack-Mix-88.jpg',
      count: '30 Products',
    },
    {
      title: 'Laundry Accessories',
      tagline: 'Heavy-Grip Pegs, Flower Airers & Folding Hangers',
      href: '/category/laundry-accessories',
      image: '/Final-Approve-Product-Images/Cloth-Hanger-Flower-Small-1941.jpg',
      count: '21 Products',
    },
    {
      title: 'Sprayers & Pumps',
      tagline: 'Lotion Dispenser Pumps & Trigger Spray Guns',
      href: '/category/sprayers-and-pumps',
      image: '/Final-Approve-Product-Images/Trigger-Spray-Gun.jpg',
      count: '5 Products',
    },
    {
      title: 'Filament',
      tagline: 'Broom Monofilaments & Flagged Brush Bristles',
      href: '/category/filament',
      image: '/placeholder-grey.svg',
      count: 'Coming Soon',
    },
  ];

  return (
    <section id="categories" className="py-20 bg-warm-100/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-2">
              Browse by Department
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal-900 tracking-tight">
              Explore by Category
            </h2>
          </div>
          <p className="text-sm text-charcoal-500 max-w-md">
            Explore our thoughtfully organized collections, designed to bring convenience, hygiene, and efficiency to every corner of your home.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href={card.href}
                className="group relative bg-white rounded-3xl overflow-hidden border border-warm-400 p-5 sm:p-6 flex flex-col justify-between shadow-subtle hover:shadow-[0_22px_45px_-8px_rgba(21,60,50,0.14)] hover:border-forest-900/40 transition-all duration-300 h-full"
              >
                {/* Full-width Product Visual with Sheen Overlay */}
                <div className="relative aspect-square w-full rounded-2xl bg-[#F4EFEA] mb-5 overflow-hidden flex items-center justify-center sheen-overlay">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <span className="absolute top-3 left-3 text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-charcoal-800 shadow-sm z-10 flex items-center gap-1.5 group-hover:bg-forest-900 group-hover:text-white transition-colors duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{card.count}</span>
                  </span>
                </div>

                {/* Text & Action */}
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-card font-bold text-lg sm:text-xl text-charcoal-900 group-hover:text-forest-900 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-charcoal-500 mt-1 line-clamp-1">
                      {card.tagline}
                    </p>
                  </div>

                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-warm-200 group-hover:bg-forest-900 group-hover:text-white text-charcoal-700 flex items-center justify-center transition-all duration-300 flex-shrink-0 group-hover:scale-110 shadow-sm">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-45 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
