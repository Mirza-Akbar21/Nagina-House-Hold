'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight, Sparkles } from 'lucide-react';

export const FeaturedProducts: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'kitchen' | 'cleaning' | 'bath' | 'laundry' | 'sprayers'>('all');

  // Curated standout items from the collection
  const featuredIds = [
    'ton-p1-1', // Bruno Kitchen Master
    'ton-p1-3', // Multi Function Hand Chopper
    'ton-p1-6', // Window Wiper (super) 1940
    'ton-p1-11', // Wiper With Spray 4500
    'ton-p1-63', // Feeder Brush (Card Pack)
    'ton-p1-36', // Bath Ball Jar Pack 123
    'ton-p1-51', // Bath Stick (with foam) 6022
    'ton-p1-12', // Cloth Clip 1017
    'ton-p1-22', // Flower Shape Rotating Cloth Hanger 1941
    'ton-sp-1', // Plain Lotion Pump 24 MM
    'ton-sp-5', // Trigger Spray Gun
  ];

  const curatedFeatured = featuredIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is typeof products[0] => Boolean(p));

  const filteredProducts = activeTab === 'all'
    ? curatedFeatured
    : curatedFeatured.filter((p) => {
        if (activeTab === 'kitchen') return p.category === 'Kitchen Accessories';
        if (activeTab === 'cleaning') return p.category === 'Cleaning Accessories' || p.category === 'Cleaning Products';
        if (activeTab === 'bath') return p.category === 'Bath Accessories';
        if (activeTab === 'laundry') return p.category === 'Laundry Accessories';
        if (activeTab === 'sprayers') return p.category === 'Sprayers & Pumps';
        return true;
      });

  return (
    <section className="py-20 bg-white border-b border-warm-400 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-2">
              Curated Highlights
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal-900 tracking-tight">
              Featured Products
            </h2>
          </div>

          {/* Filter Pills with Touch Feedback */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Featured' },
                { id: 'kitchen', label: 'Kitchen' },
                { id: 'cleaning', label: 'Cleaning' },
                { id: 'bath', label: 'Bath Accessories' },
                { id: 'laundry', label: 'Laundry' },
                { id: 'sprayers', label: 'Sprayers & Pumps' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-forest-900 text-white shadow-sm'
                    : 'bg-warm-200 text-charcoal-700 hover:bg-warm-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-warm-200 hover:bg-forest-900 hover:text-white text-charcoal-900 rounded-full text-xs sm:text-sm font-bold border border-warm-400 transition-all duration-300 hover:scale-105 active:scale-95 shadow-subtle hover:shadow-hover"
          >
            Explore All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
