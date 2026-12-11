'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Building2, Truck, ShieldCheck } from 'lucide-react';

export const TopBar: React.FC = () => {
  const renderStripItems = (keyPrefix: string) => (
    <div key={keyPrefix} className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8">
      <span className="flex items-center gap-1.5 font-medium whitespace-nowrap text-forest-200">
        <ShieldCheck className="w-3.5 h-3.5 text-sage-400 shrink-0" />
        <span className="text-white">TOP ONE NAGINA</span>
        <span className="text-forest-300">• For Those Who Ask Quality</span>
      </span>

      <span className="text-forest-600">|</span>

      <Link
        href="/wholesale"
        className="flex items-center gap-1.5 text-sage-300 hover:text-white transition-colors font-medium whitespace-nowrap"
      >
        <Building2 className="w-3.5 h-3.5 shrink-0" />
        <span>Wholesale &amp; Bulk Orders Available</span>
      </Link>

      <span className="text-forest-600">|</span>

      <span className="flex items-center gap-1.5 text-forest-100 whitespace-nowrap">
        <Truck className="w-3.5 h-3.5 text-sage-400 shrink-0" />
        <span>Nationwide Dispatch Available for B2B &amp; Wholesale Inquiries</span>
      </span>

      <span className="text-forest-600">|</span>

      <a
        href="tel:+923000000000"
        className="flex items-center gap-1.5 text-forest-200 hover:text-white transition-colors whitespace-nowrap"
      >
        <Phone className="w-3 h-3 text-sage-400 shrink-0" />
        <span>+92 (300) 000-0000</span>
      </a>

      <span className="text-forest-600">|</span>

      <span className="font-semibold text-white tracking-wider whitespace-nowrap">
        Product Showcase
      </span>

      <span className="text-forest-600">|</span>
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden bg-forest-900 text-white text-[11px] sm:text-xs py-2 border-b border-forest-800 select-none">
      {/* Edge fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-forest-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-forest-900 to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center">
        {renderStripItems('a')}
        {renderStripItems('b')}
      </div>
    </div>
  );
};
