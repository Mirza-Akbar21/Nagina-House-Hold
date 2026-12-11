'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Building2, CheckCircle2 } from 'lucide-react';

export const PromoBanner: React.FC = () => {
  return (
    <section className="py-16 bg-forest-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-[radial-gradient(#82A88B_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sage-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-800 text-sage-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Manufacturer & Wholesale Advantage</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight leading-tight">
              Everything Your Business Needs, <br className="hidden sm:inline" />
              <span className="text-sage-300">Under One Roof.</span>
            </h2>

            <p className="text-sm sm:text-base text-forest-100 max-w-2xl leading-relaxed">
              Explore our extensive collection of practical household and everyday essentials. Whether stocking wholesale distribution networks, outfitting commercial properties, or fulfilling corporate bulk orders, we deliver verified quality and competitive B2B wholesale rates.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-forest-200">
                <CheckCircle2 className="w-4 h-4 text-sage-400 flex-shrink-0" />
                <span>Container & Carton Volumes</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-forest-200">
                <CheckCircle2 className="w-4 h-4 text-sage-400 flex-shrink-0" />
                <span>Custom Packing Quotes</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-forest-200">
                <CheckCircle2 className="w-4 h-4 text-sage-400 flex-shrink-0" />
                <span>Fast Nationwide Dispatch</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/wholesale"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-charcoal-900 bg-[#82A88B] hover:bg-[#72987a] rounded-xl text-xs sm:text-sm font-bold shadow-premium transition-all hover:scale-105 active:scale-95"
              >
                <Building2 className="w-4 h-4" />
                Explore Wholesale
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-forest-800 hover:bg-forest-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all border border-forest-700"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Visual Badge */}
          <div className="lg:col-span-4 relative flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-forest-800/80 border border-forest-700/60 p-6 flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-sm">
              <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-sage-300 bg-white p-1 mb-4 shadow-subtle">
                <Image src="/brand/logo.png" alt="Top One Nagina Seal" fill className="object-contain" />
              </div>
              <h3 className="font-display font-extrabold text-white text-base">
                TOP ONE NAGINA
              </h3>
              <p className="text-[11px] text-sage-300 mt-1 uppercase tracking-wider font-semibold">
                House Hold Essentials
              </p>
              <div className="mt-4 pt-4 border-t border-forest-700/80 text-[11px] text-forest-200">
                Supplying commercial distributors, supermarkets, and wholesale businesses across Pakistan with trusted quality products.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
