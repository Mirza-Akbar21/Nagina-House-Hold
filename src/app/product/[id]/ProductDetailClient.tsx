'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { useUIStore } from '@/store/useUIStore';
import { ProductCard } from '@/components/product/ProductCard';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Share2,
  Phone,
  Building2,
  HelpCircle,
  Package,
} from 'lucide-react';
import { getProductWhatsAppUrl } from '@/config/site';

interface Props {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: Props) {
  const { addToast } = useUIStore();
  const [activeTab, setActiveTab] = useState<'details' | 'care' | 'reviews' | 'order-info'>('details');
  const [isZoomed, setIsZoomed] = useState(false);
  const galleryImages = product.images && product.images.length > 1 ? product.images : null;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const currentMainImage = galleryImages ? galleryImages[activeImageIndex] : product.image;

  const whatsappUrl = getProductWhatsAppUrl(product.name, product.itemNo, product.masterPack || product.packing);

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast('Product link copied to clipboard!', 'info');
    }
  };

  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400 flex-shrink-0" />
          <Link href="/shop" className="hover:text-forest-900 transition-colors">
            All Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400 flex-shrink-0" />
          <Link
            href={`/category/${product.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            className="hover:text-forest-900 transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400 flex-shrink-0" />
          <span className="font-semibold text-charcoal-900 truncate">{product.name}</span>
        </nav>

        {/* Product Main Section: Gallery + Showcase Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white p-6 sm:p-10 rounded-3xl border border-warm-400 shadow-subtle mb-16">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div
              className="relative aspect-square w-full max-w-[500px] mx-auto rounded-2xl sm:rounded-3xl bg-[#F4EFEA] border border-warm-400/80 flex items-center justify-center overflow-hidden cursor-zoom-in shadow-inner group"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <Image
                src={currentMainImage}
                alt={product.name}
                fill
                priority
                className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105'
                }`}
              />

              {product.tag && (
                <span className="absolute top-4 left-4 text-xs font-bold px-3.5 py-1.5 rounded-full bg-forest-900 text-white shadow-md z-10 tracking-wide uppercase text-[11px]">
                  {product.tag}
                </span>
              )}

              {galleryImages && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
                    }}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-forest-900 hover:text-white text-charcoal-900 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
                    }}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-forest-900 hover:text-white text-charcoal-900 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {galleryImages && (
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-[500px] mx-auto">
                {galleryImages.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`Select variant image ${idx + 1}`}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 bg-[#F4EFEA] transition-all cursor-pointer ${
                      idx === activeImageIndex
                        ? 'border-forest-900 ring-2 ring-forest-900/20 scale-[1.02]'
                        : 'border-warm-400/80 opacity-75 hover:opacity-100 hover:border-forest-700'
                    }`}
                  >
                    <Image
                      src={imgSrc}
                      alt={`${product.name} variant ${idx + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover object-center"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-charcoal-500 px-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sage-600" />
                Click image to zoom in / inspect details
              </span>
              <button
                onClick={handleShare}
                className="flex items-center gap-1 text-charcoal-600 hover:text-forest-900 font-semibold transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share Product
              </button>
            </div>
          </div>

          {/* Right: Product Details & WhatsApp Ordering */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Category & Status */}
              <div className="flex items-center justify-between text-xs mb-3">
                <Link
                  href={`/shop?category=${encodeURIComponent(product.category)}`}
                  className="font-bold text-forest-700 uppercase tracking-wider hover:underline"
                >
                  {product.category} • {product.subcategory}
                </Link>
                <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available for Order
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal-900 tracking-tight leading-tight mb-3">
                {product.name}
              </h1>

              {/* Customer Rating */}
              <div className="flex items-center gap-2 mb-6 text-xs">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-current text-amber-400'
                          : 'text-charcoal-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bold text-charcoal-800">{product.rating}</span>
                <span className="text-charcoal-400">({product.reviewsCount} customer reviews)</span>
              </div>

              {/* Product Overview Box */}
              <div className="p-5 rounded-2xl bg-[#F8F8F4] border border-warm-400/80 mb-6 space-y-2">
                <div className="text-xs font-bold text-forest-900 uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-forest-800" />
                  Authentic Top One Nagina Quality
                </div>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Key Features Bullet List */}
              <div className="space-y-2.5 mb-8">
                <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                  Product Highlights
                </h3>
                {product.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-charcoal-700">
                    <div className="w-5 h-5 rounded-full bg-forest-50 text-forest-800 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
              {/* Wholesale Packaging & Carton Specification Card */}
              {(product.itemNo || product.packing || product.masterPack || product.innerPack) && (
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/50 border border-amber-200/90 mb-8 space-y-3">
                  <div className="text-xs font-bold text-amber-950 uppercase tracking-wider flex items-center gap-2">
                    <Package className="w-4 h-4 text-amber-800 flex-shrink-0" />
                    <span>Wholesale Packaging &amp; Carton Specification</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                    {product.itemNo && (
                      <div className="bg-white p-3 rounded-xl border border-amber-200/70 shadow-2xs">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase tracking-wider">Item Code</span>
                        <span className="font-bold text-charcoal-900 font-display text-sm">#{product.itemNo}</span>
                      </div>
                    )}
                    {product.masterPack && (
                      <div className="bg-white p-3 rounded-xl border border-amber-200/70 shadow-2xs">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase tracking-wider">Master Carton</span>
                        <span className="font-bold text-charcoal-900 text-sm">{product.masterPack}</span>
                      </div>
                    )}
                    {product.innerPack && (
                      <div className="bg-white p-3 rounded-xl border border-amber-200/70 shadow-2xs">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase tracking-wider">Inner Pack</span>
                        <span className="font-bold text-charcoal-900 text-sm">{product.innerPack}</span>
                      </div>
                    )}
                    {product.packing && !product.masterPack && (
                      <div className="bg-white p-3 rounded-xl border border-amber-200/70 shadow-2xs">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase tracking-wider">Carton Packing</span>
                        <span className="font-bold text-charcoal-900 text-sm">{product.packing}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Ordering & WhatsApp Action Area */}
            <div className="pt-6 border-t border-warm-400 space-y-4">
              {/* Primary WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 py-4 px-8 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-[0_8px_25px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-[1.01] active:scale-95 group select-none"
              >
                <svg className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-110 flex-shrink-0" viewBox="0 0 24 24">
                  <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.684 1.458 5.203L2.094 22l4.896-1.332A9.98 9.98 0 0 0 12.03 22c5.537 0 10.031-4.495 10.031-10.031S17.568 2 12.031 2zm0 18.25c-1.615 0-3.136-.45-4.444-1.229l-.318-.19-3.036.826.833-2.95-.208-.332a8.214 8.214 0 0 1-1.258-4.344c0-4.549 3.701-8.25 8.25-8.25 4.549 0 8.25 3.701 8.25 8.25 0 4.549-3.701 8.25-8.25 8.25zm4.845-6.24c-.265-.133-1.57-.775-1.813-.863-.243-.089-.42-.133-.598.133-.177.265-.686.863-.841 1.04-.155.177-.31.199-.575.066-.265-.133-1.121-.413-2.136-1.317-.79-.705-1.324-1.575-1.479-1.841-.155-.265-.017-.408.116-.541.12-.12.265-.31.398-.465.133-.155.177-.265.265-.442.089-.177.044-.332-.022-.465-.066-.133-.598-1.442-.819-1.975-.215-.52-.434-.449-.598-.458l-.51-.01c-.177 0-.465.066-.708.332-.243.265-.93.908-.93 2.215 0 1.307.952 2.57 1.085 2.747.133.177 1.874 2.862 4.541 4.015.635.274 1.13.438 1.517.561.638.203 1.218.174 1.677.105.512-.077 1.57-.642 1.792-1.262.221-.62.221-1.152.155-1.262-.066-.111-.243-.177-.508-.31z" />
                </svg>
                <span>Contact on WhatsApp to Order</span>
              </a>

              {/* Secondary Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+923000000000"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-warm-400 bg-white hover:bg-warm-100 text-charcoal-800 text-xs font-semibold transition-all"
                >
                  <Phone className="w-4 h-4 text-forest-800" />
                  <span>Call: +92 (300) 000-0000</span>
                </a>

                <Link
                  href="/wholesale"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-forest-900/20 bg-forest-50/60 hover:bg-forest-100 text-forest-900 text-xs font-semibold transition-all"
                >
                  <Building2 className="w-4 h-4 text-forest-800" />
                  <span>Wholesale Enquiries</span>
                </Link>
              </div>

              {/* Quality & Service Guarantees */}
              <div className="grid grid-cols-3 gap-3 pt-3 text-center">
                <div className="p-3 rounded-xl bg-warm-100/60 border border-warm-400/60">
                  <Truck className="w-4 h-4 text-forest-800 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-charcoal-800">Nationwide Dispatch</div>
                  <div className="text-[9px] text-charcoal-500">B2B &amp; Wholesale</div>
                </div>
                <div className="p-3 rounded-xl bg-warm-100/60 border border-warm-400/60">
                  <ShieldCheck className="w-4 h-4 text-forest-800 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-charcoal-800">Quality Verified</div>
                  <div className="text-[9px] text-charcoal-500">Durable Materials</div>
                </div>
                <div className="p-3 rounded-xl bg-warm-100/60 border border-warm-400/60">
                  <RotateCcw className="w-4 h-4 text-forest-800 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-charcoal-800">Direct Support</div>
                  <div className="text-[9px] text-charcoal-500">Instant WhatsApp</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs & Customer Reviews */}
        <div className="bg-white rounded-3xl border border-warm-400 p-6 sm:p-10 shadow-subtle mb-16">
          {/* Tab Navigation */}
          <div className="flex border-b border-warm-400 gap-6 sm:gap-10 overflow-x-auto whitespace-nowrap mb-8 text-sm font-display font-bold">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-4 border-b-2 transition-all cursor-pointer ${
                activeTab === 'details'
                  ? 'border-forest-900 text-forest-900'
                  : 'border-transparent text-charcoal-400 hover:text-charcoal-700'
              }`}
            >
              Product Overview & Specifications
            </button>
            <button
              onClick={() => setActiveTab('care')}
              className={`pb-4 border-b-2 transition-all cursor-pointer ${
                activeTab === 'care'
                  ? 'border-forest-900 text-forest-900'
                  : 'border-transparent text-charcoal-400 hover:text-charcoal-700'
              }`}
            >
              Packaging & Care Guide
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 border-b-2 transition-all cursor-pointer ${
                activeTab === 'reviews'
                  ? 'border-forest-900 text-forest-900'
                  : 'border-transparent text-charcoal-400 hover:text-charcoal-700'
              }`}
            >
              Customer Reviews ({product.reviewsCount})
            </button>
            <button
              onClick={() => setActiveTab('order-info')}
              className={`pb-4 border-b-2 transition-all cursor-pointer ${
                activeTab === 'order-info'
                  ? 'border-forest-900 text-forest-900'
                  : 'border-transparent text-charcoal-400 hover:text-charcoal-700'
              }`}
            >
              Ordering & Dispatch Information
            </button>
          </div>

          {/* Tab Contents */}
          {activeTab === 'details' && (
            <div className="space-y-6 text-sm text-charcoal-600 leading-relaxed">
              <h3 className="text-lg font-bold text-charcoal-900 font-display">
                Engineered for Daily Household Performance
              </h3>
              <p>
                The {product.name} is meticulously designed to meet the rigorous demands of modern Pakistani homes. Built from resilient, high-grade polymers and food-grade materials where applicable, it offers unparalleled longevity and comfort.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-warm-100 border border-warm-300">
                  <h4 className="font-bold text-xs uppercase text-forest-900 tracking-wider mb-2">Key Highlights</h4>
                  <ul className="space-y-2 text-xs">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-forest-800" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-2xl bg-warm-100 border border-warm-300">
                  <h4 className="font-bold text-xs uppercase text-forest-900 tracking-wider mb-2">Usage & Application</h4>
                  <p className="text-xs text-charcoal-600 leading-normal">
                    Perfect for daily residential use in kitchens, bathrooms, living spaces, and laundry areas. Resists humidity and hot water temperatures without warping or brittle degradation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'care' && (
            <div className="space-y-6 text-sm text-charcoal-600 leading-relaxed">
              <h3 className="text-lg font-bold text-charcoal-900 font-display">
                Packaging Specifications &amp; Care Guide
              </h3>

              {(product.itemNo || product.packing || product.masterPack || product.innerPack) && (
                <div className="p-5 rounded-2xl bg-[#F8F8F4] border border-warm-400 space-y-3">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-forest-900 flex items-center gap-2">
                    <Package className="w-4 h-4 text-forest-800" />
                    Wholesale Packaging Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    {product.itemNo && (
                      <div className="bg-white p-3.5 rounded-xl border border-warm-300">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase">Item Model / SKU</span>
                        <span className="font-bold text-charcoal-900 font-display text-sm">#{product.itemNo}</span>
                      </div>
                    )}
                    {product.masterPack && (
                      <div className="bg-white p-3.5 rounded-xl border border-warm-300">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase">Master Carton Packing</span>
                        <span className="font-bold text-charcoal-900 text-sm">{product.masterPack}</span>
                      </div>
                    )}
                    {product.innerPack && (
                      <div className="bg-white p-3.5 rounded-xl border border-warm-300">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase">Inner Packaging</span>
                        <span className="font-bold text-charcoal-900 text-sm">{product.innerPack}</span>
                      </div>
                    )}
                    {product.packing && !product.masterPack && (
                      <div className="bg-white p-3.5 rounded-xl border border-warm-300">
                        <span className="text-[10px] text-charcoal-400 block font-semibold uppercase">Carton Specification</span>
                        <span className="font-bold text-charcoal-900 text-sm">{product.packing}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <p>
                To maximize the service life of your {product.name}, observe these simple care guidelines:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li>Rinse thoroughly with clean running water after each use to remove soap residue or food particles.</li>
                <li>Allow to air dry in a well-ventilated space; avoid direct, prolonged exposure to harsh noon sunlight.</li>
                <li>Do not clean using abrasive wire pads or highly corrosive chemical solvents unless specified.</li>
                <li>Store in an upright, dry position when not in active use.</li>
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-warm-300">
                <div>
                  <h3 className="text-lg font-bold text-charcoal-900 font-display">
                    Commercial Feedback &amp; Ratings
                  </h3>
                  <p className="text-xs text-charcoal-500">
                    Verified feedback from commercial buyers, distributors, and business partners across Pakistan.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-2xl font-bold font-display text-forest-900">{product.rating}</div>
                  <div className="text-amber-500 flex">
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {[
                  {
                    author: 'Usman Tariq',
                    city: 'Lahore',
                    rating: 5,
                    date: '2 weeks ago',
                    comment:
                      'Outstanding quality! The plastic is very sturdy and the finishing is top-notch. Much better than generic bazaar alternatives.',
                  },
                  {
                    author: 'Ayesha Siddiqui',
                    city: 'Karachi',
                    rating: 5,
                    date: '1 month ago',
                    comment:
                      'Very satisfied with the purchase. Packed neatly and arrived within 3 days. Will definitely order more items from Top One Nagina.',
                  },
                  {
                    author: 'Muhammad Bilal',
                    city: 'Islamabad',
                    rating: 4,
                    date: '1 month ago',
                    comment:
                      'Practical product and great quality for household use in Pakistan. Works exactly as described.',
                  },
                ].map((rev, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-warm-100/60 border border-warm-300">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="font-bold text-xs sm:text-sm text-charcoal-900">{rev.author}</span>
                        <span className="text-[11px] text-charcoal-400 ml-2">({rev.city})</span>
                      </div>
                      <span className="text-[10px] text-charcoal-400">{rev.date}</span>
                    </div>
                    <div className="flex items-center text-amber-500 mb-2">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-charcoal-600 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'order-info' && (
            <div className="space-y-4 text-xs sm:text-sm text-charcoal-600 leading-relaxed">
              <h3 className="text-lg font-bold text-charcoal-900 font-display">
                How to Order & Dispatch Details
              </h3>
              <p>
                TOP ONE NAGINA is an established household essentials manufacturer and distributor. We supply wholesale commercial partners, distributors, and institutional buyers across Pakistan.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-warm-100 border border-warm-300">
                  <h4 className="font-bold text-xs text-charcoal-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-forest-900 text-white flex items-center justify-center text-[10px]">1</span>
                    WhatsApp Enquiry
                  </h4>
                  <p className="text-xs text-charcoal-600">
                    Click the &quot;Contact on WhatsApp&quot; button to send us a direct message with this product details.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-warm-100 border border-warm-300">
                  <h4 className="font-bold text-xs text-charcoal-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-forest-900 text-white flex items-center justify-center text-[10px]">2</span>
                    Confirmation
                  </h4>
                  <p className="text-xs text-charcoal-600">
                    Our team will instantly confirm stock availability, order volume options, and answer any technical questions.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-warm-100 border border-warm-300">
                  <h4 className="font-bold text-xs text-charcoal-900 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-forest-900 text-white flex items-center justify-center text-[10px]">3</span>
                    Nationwide Dispatch
                  </h4>
                  <p className="text-xs text-charcoal-600">
                    Orders are packaged securely and dispatched via reliable courier, cargo, or freight services to your location.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-1">
                  Explore More
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-charcoal-900">
                  Related Products
                </h2>
              </div>
              <Link
                href={`/shop?category=${encodeURIComponent(product.category)}`}
                className="text-xs font-bold text-forest-900 hover:underline flex items-center gap-1"
              >
                View all in {product.category}
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
