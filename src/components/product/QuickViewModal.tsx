'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useUIStore } from '@/store/useUIStore';
import { X, Star, Check, ShieldCheck, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { getProductWhatsAppUrl } from '@/config/site';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct } = useUIStore();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const gallery =
    quickViewProduct.images && quickViewProduct.images.length > 1
      ? quickViewProduct.images
      : null;
  const currentImage = gallery ? gallery[activeIdx] : quickViewProduct.image;

  const handleClose = () => {
    setQuickViewProduct(null);
  };

  const whatsappUrl = getProductWhatsAppUrl(
    quickViewProduct.name,
    quickViewProduct.itemNo,
    quickViewProduct.masterPack || quickViewProduct.packing
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-3xl w-full shadow-hover overflow-hidden z-10 border border-warm-400 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-charcoal-500 hover:text-charcoal-900 shadow-subtle transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative aspect-square md:aspect-auto md:h-full md:min-h-[340px] bg-[#F4EFEA] flex items-center justify-center border-b md:border-b-0 md:border-r border-warm-400/80 overflow-hidden">
            <Image
              src={currentImage}
              alt={quickViewProduct.name}
              fill
              className="w-full h-full object-cover object-center"
            />
            {quickViewProduct.tag && (
              <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full bg-forest-900 text-white shadow-sm z-10 tracking-wide uppercase text-[11px]">
                {quickViewProduct.tag}
              </span>
            )}
            {gallery && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev - 1 + gallery.length) % gallery.length)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-forest-900 hover:text-white text-charcoal-900 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-forest-900 hover:text-white text-charcoal-900 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 inset-x-0 z-20 flex items-center justify-center gap-1.5">
                  {gallery.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`View image ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeIdx ? 'w-5 bg-forest-900' : 'w-2 bg-white/90 shadow-xs'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right: Info & WhatsApp CTA */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-charcoal-500 mb-2">
                <span className="uppercase font-semibold tracking-wider text-forest-700">
                  {quickViewProduct.category}
                </span>
                <span className="text-emerald-700 font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Available for Order
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-card font-bold text-charcoal-900 mb-2 leading-snug">
                {quickViewProduct.name}
              </h2>

              <div className="flex items-center gap-2 mb-4 text-xs">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(quickViewProduct.rating)
                          ? 'fill-current text-amber-400'
                          : 'text-charcoal-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-charcoal-700">{quickViewProduct.rating}</span>
                <span className="text-charcoal-400">({quickViewProduct.reviewsCount} customer reviews)</span>
              </div>

              {/* Description */}
              <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
                {quickViewProduct.description}
              </p>

              {/* Packaging Specification Badge */}
              {(quickViewProduct.itemNo || quickViewProduct.masterPack || quickViewProduct.packing) && (
                <div className="mb-4 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-[11px] flex flex-wrap items-center gap-2 text-charcoal-700">
                  {quickViewProduct.itemNo && (
                    <span className="font-bold text-amber-950 font-display">Item #{quickViewProduct.itemNo}</span>
                  )}
                  {quickViewProduct.itemNo && (quickViewProduct.masterPack || quickViewProduct.packing) && (
                    <span className="text-amber-300">•</span>
                  )}
                  {(quickViewProduct.masterPack || quickViewProduct.packing) && (
                    <span className="text-charcoal-600">
                      Carton: <strong className="text-charcoal-900">{quickViewProduct.masterPack || quickViewProduct.packing}</strong>
                    </span>
                  )}
                </div>
              )}

              {/* Key Highlights */}
              <div className="space-y-2 mb-6">
                {quickViewProduct.features.slice(0, 3).map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-charcoal-700">
                    <ShieldCheck className="w-4 h-4 text-forest-800 flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions: WhatsApp CTA + Full Details */}
            <div className="space-y-3 pt-4 border-t border-warm-400">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm shadow-md transition-all hover:scale-[1.02] active:scale-95"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.684 1.458 5.203L2.094 22l4.896-1.332A9.98 9.98 0 0 0 12.03 22c5.537 0 10.031-4.495 10.031-10.031S17.568 2 12.031 2zm0 18.25c-1.615 0-3.136-.45-4.444-1.229l-.318-.19-3.036.826.833-2.95-.208-.332a8.214 8.214 0 0 1-1.258-4.344c0-4.549 3.701-8.25 8.25-8.25 4.549 0 8.25 3.701 8.25 8.25 0 4.549-3.701 8.25-8.25 8.25zm4.845-6.24c-.265-.133-1.57-.775-1.813-.863-.243-.089-.42-.133-.598.133-.177.265-.686.863-.841 1.04-.155.177-.31.199-.575.066-.265-.133-1.121-.413-2.136-1.317-.79-.705-1.324-1.575-1.479-1.841-.155-.265-.017-.408.116-.541.12-.12.265-.31.398-.465.133-.155.177-.265.265-.442.089-.177.044-.332-.022-.465-.066-.133-.598-1.442-.819-1.975-.215-.52-.434-.449-.598-.458l-.51-.01c-.177 0-.465.066-.708.332-.243.265-.93.908-.93 2.215 0 1.307.952 2.57 1.085 2.747.133.177 1.874 2.862 4.541 4.015.635.274 1.13.438 1.517.561.638.203 1.218.174 1.677.105.512-.077 1.57-.642 1.792-1.262.221-.62.221-1.152.155-1.262-.066-.111-.243-.177-.508-.31z" />
                </svg>
                <span>Contact on WhatsApp to Order</span>
              </a>

              <Link
                href={`/product/${quickViewProduct.id}`}
                onClick={handleClose}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-warm-200 hover:bg-forest-900 hover:text-white text-charcoal-800 font-semibold text-xs transition-all"
              >
                <span>View Full Product Specifications</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
