'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/data/categories';
import { ArrowRight, Sparkles } from 'lucide-react';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave || onClose}
      className="absolute top-full left-0 right-0 bg-white border-b border-warm-400 shadow-premium z-40 animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {categories.map((cat) => (
            <div key={cat.id} className="group/item flex flex-col justify-between">
              <div>
                {/* Category Header */}
                <Link
                  href={`/category/${cat.slug}`}
                  onClick={onClose}
                  className="block font-card font-bold text-charcoal-900 text-sm mb-1 hover:text-forest-900 transition-colors"
                >
                  {cat.name}
                </Link>
                <p className="text-xs text-charcoal-500 mb-4 line-clamp-1">
                  {cat.tagline}
                </p>

                {/* Subcategories list */}
                <ul className="space-y-2 mb-4">
                  {cat.subcategories.map((sub, i) => (
                    <li key={i}>
                      <Link
                        href={`/shop?category=${encodeURIComponent(cat.name)}&sub=${encodeURIComponent(sub)}`}
                        onClick={onClose}
                        className="text-xs text-charcoal-600 hover:text-forest-900 hover:translate-x-1 inline-block transition-transform"
                      >
                        {sub}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual Card */}
              <Link
                href={`/category/${cat.slug}`}
                onClick={onClose}
                className="relative block rounded-xl overflow-hidden bg-warm-200/80 p-3 border border-warm-400/80 group-hover/item:border-forest-900/30 transition-all"
              >
                <div className="relative aspect-square w-full rounded-lg overflow-hidden mb-2 bg-white">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-contain p-2 group-hover/item:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-forest-900">
                  <span>{cat.itemCount > 0 ? `Explore ${cat.itemCount}+ Products` : 'Coming Soon'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/item:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 pt-6 border-t border-warm-400 flex items-center justify-between bg-warm-100 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-900 text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-sage-400" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-charcoal-900">
                Are you looking for Wholesale Distribution or Bulk Purchasing?
              </h4>
              <p className="text-[11px] text-charcoal-500">
                Direct container, carton, and supermarket supply quotes with priority B2B dispatch.
              </p>
            </div>
          </div>
          <Link
            href="/wholesale"
            onClick={onClose}
            className="flex-shrink-0 px-4 py-2 bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold rounded-xl transition-all shadow-sm active:scale-95"
          >
            Request Wholesale Quotation
          </Link>
        </div>
      </div>
    </div>
  );
};
