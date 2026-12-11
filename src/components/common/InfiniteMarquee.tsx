'use client';

import React from 'react';
import { Sparkles, ShieldCheck, Truck, Factory, Package, Star } from 'lucide-react';

interface MarqueeItem {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
  badge?: string;
}

export const InfiniteMarquee: React.FC = () => {
  const items: MarqueeItem[] = [
    { icon: Factory, text: 'Direct Manufacturer & Wholesale Supplier', badge: 'Est. 1980s' },
    { icon: ShieldCheck, text: 'Original Top One Nagina Standard — We Sell Only Original Quality' },
    { icon: Package, text: '76+ Verified Showcase Products Across 6 Departments', badge: 'Showcase' },
    { icon: Truck, text: 'Nationwide Freight & B2B Bulk Dispatch to All Major Cities' },
    { icon: Sparkles, text: 'High-Density Virgin Polymers & Food-Grade Surgical Steel' },
    { icon: Star, text: 'Dedicated WhatsApp Support for Wholesale Quotations' },
  ];

  return (
    <div className="relative w-full overflow-hidden bg-forest-950 text-white py-3.5 border-y border-forest-800/80 select-none shadow-inner">
      {/* Edge gradient fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-forest-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-forest-950 to-transparent z-10 pointer-events-none" />

      {/* Scrolling Content - Doubled for Seamless Loop */}
      <div className="animate-marquee flex items-center gap-8">
        {[...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3 px-3 shrink-0 text-xs sm:text-sm font-semibold tracking-wide text-forest-100/90 hover:text-white transition-colors cursor-default"
            >
              <div className="w-6 h-6 rounded-full bg-forest-800/90 border border-forest-700/80 flex items-center justify-center text-emerald-400 shrink-0 shadow-xs">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="whitespace-nowrap">{item.text}</span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {item.badge}
                </span>
              )}
              <span className="text-forest-600 ml-4 font-bold">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
