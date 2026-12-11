'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { useUIStore } from '@/store/useUIStore';
import { Eye, Star, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, priority = false }) => {
  const { setQuickViewProduct } = useUIStore();
  const gallery = product.images && product.images.length > 1 ? product.images : null;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);

  useEffect(() => {
    if (!gallery || isCardHovered) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % gallery.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [gallery, isCardHovered]);

  const currentImage = gallery ? gallery[activeIdx] : product.image;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!gallery) return;
    setActiveIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!gallery) return;
    setActiveIdx((prev) => (prev + 1) % gallery.length);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div
      onMouseEnter={() => gallery && setIsCardHovered(true)}
      onMouseLeave={() => gallery && setIsCardHovered(false)}
      className="group relative bg-white rounded-2xl sm:rounded-3xl border border-warm-400/80 overflow-hidden transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-8px_rgba(21,60,50,0.16)] hover:border-forest-900/40 active:scale-[0.99] flex flex-col h-full select-none"
    >
      {/* Top Badges Overlay (Non-pricing only) */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex flex-col gap-1 items-start">
          {product.tag && (
            <span className="pointer-events-auto text-[10px] sm:text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-forest-900 text-white shadow-sm flex items-center gap-1.5 group-hover:bg-emerald-950 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{product.tag}</span>
            </span>
          )}
        </div>

        {product.itemNo && (
          <span className="pointer-events-auto text-[10px] font-bold tracking-wide px-2.5 py-0.5 rounded-full bg-white/95 text-charcoal-700 border border-warm-300 shadow-xs">
            #{product.itemNo}
          </span>
        )}
      </div>

      {/* Full-Width Edge-to-Edge Image Container with Light Sheen Effect */}
      <Link
        href={`/product/${product.id}`}
        className="block relative w-full aspect-square bg-[#F4EFEA] overflow-hidden group/img cursor-pointer sheen-overlay"
      >
        <Image
          src={currentImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-300 ease-out"
        />

        {/* Multi-Image Slider Controls (Only for multi-variant products) */}
        {gallery && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Previous product image"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-white/90 hover:bg-forest-900 hover:text-white text-charcoal-800 shadow-md flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-150"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Next product image"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-white/90 hover:bg-forest-900 hover:text-white text-charcoal-800 shadow-md flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-150"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2 inset-x-0 z-20 flex items-center justify-center gap-1.5 sm:group-hover:opacity-0 transition-opacity duration-150">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveIdx(idx);
                  }}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    idx === activeIdx ? 'w-4 bg-forest-900' : 'w-1.5 bg-white/85 shadow-xs'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Subtle Ambient Sheen on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />

        {/* Quick View Button (Desktop hover overlay) */}
        <div className="absolute inset-x-0 bottom-3 px-4 hidden sm:flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-20">
          <button
            onClick={handleQuickView}
            className="flex items-center gap-1.5 px-4 py-2 bg-white/95 hover:bg-forest-900 hover:text-white text-forest-900 text-xs font-bold rounded-full shadow-premium transition-all duration-150 hover:scale-105 active:scale-95"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick Preview</span>
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-xs text-charcoal-500 mb-1.5">
          <span className="font-semibold text-forest-800 uppercase tracking-wider text-[10px] sm:text-[11px]">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-charcoal-800 font-bold text-[11px]">{product.rating}</span>
            <span className="text-charcoal-400 text-[10px]">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/product/${product.id}`} className="block mb-2 group-hover:text-forest-900 transition-colors">
          <h3 className="font-card font-bold text-charcoal-900 text-sm sm:text-base leading-snug line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Short Description */}
        <p className="text-xs text-charcoal-500 line-clamp-2 mb-4 leading-relaxed flex-1">
          {product.shortDescription}
        </p>

        {/* Showcase Action Bar (Sole View Details CTA with Spring Animation) */}
        <div className="mt-auto pt-3 border-t border-warm-400/60 flex items-center">
          <Link
            href={`/product/${product.id}`}
            className="group/btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-forest-900 hover:bg-forest-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.01] active:scale-95"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </div>
  );
};
