'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useUIStore } from '@/store/useUIStore';
import { categories } from '@/data/categories';
import { getWhatsAppUrl } from '@/config/site';
import { X, Search, ChevronDown, ChevronRight, Building2, Phone, Mail, HelpCircle, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const MobileDrawer: React.FC = () => {
  const router = useRouter();
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useUIStore();

  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  if (!isMobileMenuOpen) return null;

  const handleClose = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleClose();
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl flex flex-col border-r border-warm-400 z-10 animate-in slide-in-from-left duration-300">
        {/* Header */}
        <div className="p-4 border-b border-warm-400 flex items-center justify-between bg-warm-200/50">
          <Link href="/" onClick={handleClose} className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-forest-900/20 bg-white flex-shrink-0">
              <Image src="/brand/logo.png" alt="Top One Nagina" fill className="object-contain p-0.5" />
            </div>
            <div>
              <span className="font-display font-extrabold text-sm tracking-tight text-forest-900 leading-none block">
                TOP ONE NAGINA
              </span>
              <span className="text-[9px] tracking-widest text-charcoal-500 uppercase font-semibold">
                House Hold Essentials
              </span>
            </div>
          </Link>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg hover:bg-warm-300 text-charcoal-500 hover:text-charcoal-900 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-warm-300">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, wipers, brooms..."
              className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-warm-400 bg-warm-100 focus:outline-none focus:border-forest-900 text-charcoal-900"
            />
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-3 pointer-events-none" />
          </form>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          <Link
            href="/"
            onClick={handleClose}
            className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-charcoal-900 hover:bg-forest-50 hover:text-forest-900 transition-colors"
          >
            Home
          </Link>

          <Link
            href="/shop"
            onClick={handleClose}
            className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-charcoal-900 hover:bg-forest-50 hover:text-forest-900 transition-colors"
          >
            Shop All Products
          </Link>

          {/* Categories Accordion */}
          <div className="pt-2 pb-2">
            <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-charcoal-400 mb-1">
              Categories
            </div>
            {categories.map((cat) => {
              const isExpanded = expandedCat === cat.id;
              return (
                <div key={cat.id} className="rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between py-2 px-3 text-sm font-medium text-charcoal-800 hover:bg-warm-200/60 rounded-xl">
                    <Link
                      href={`/category/${cat.slug}`}
                      onClick={handleClose}
                      className="flex-1 hover:text-forest-900"
                    >
                      {cat.name}
                    </Link>
                    <button
                      onClick={() => setExpandedCat(isExpanded ? null : cat.id)}
                      className="p-1 text-charcoal-400 hover:text-charcoal-800"
                      aria-label="Expand category"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-forest-900" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="pl-6 pr-3 py-1 space-y-1 bg-warm-100/50 rounded-lg my-1">
                      {cat.subcategories.map((sub, i) => (
                        <Link
                          key={i}
                          href={`/shop?category=${encodeURIComponent(cat.name)}&sub=${encodeURIComponent(sub)}`}
                          onClick={handleClose}
                          className="block py-1.5 text-xs text-charcoal-600 hover:text-forest-900"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-warm-300 space-y-1">
            <Link
              href="/wholesale"
              onClick={handleClose}
              className="flex items-center gap-2 py-2.5 px-3 rounded-xl text-sm font-bold text-forest-900 bg-forest-50/80 hover:bg-forest-100 transition-colors"
            >
              <Building2 className="w-4 h-4 text-forest-700" />
              Wholesale Enquiries
            </Link>

            <Link
              href="/about"
              onClick={handleClose}
              className="block py-2 px-3 rounded-xl text-sm font-medium text-charcoal-800 hover:bg-warm-200 transition-colors"
            >
              About Top One Nagina
            </Link>

            <Link
              href="/contact"
              onClick={handleClose}
              className="block py-2 px-3 rounded-xl text-sm font-medium text-charcoal-800 hover:bg-warm-200 transition-colors"
            >
              Contact Us
            </Link>

            <Link
              href="/faq"
              onClick={handleClose}
              className="block py-2 px-3 rounded-xl text-sm font-medium text-charcoal-800 hover:bg-warm-200 transition-colors"
            >
              FAQ & Help
            </Link>

            <Link
              href="/shipping-returns"
              onClick={handleClose}
              className="block py-2 px-3 rounded-xl text-sm font-medium text-charcoal-800 hover:bg-warm-200 transition-colors"
            >
              Shipping & Returns Policy
            </Link>
          </div>
        </div>

        {/* Bottom Contact & WhatsApp Quick Action */}
        <div className="p-4 border-t border-warm-400 bg-warm-200/50 space-y-3">
          {/* Prominent WhatsApp CTA */}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="w-full flex items-center justify-center gap-2 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.684 1.458 5.203L2.094 22l4.896-1.332A9.98 9.98 0 0 0 12.03 22c5.537 0 10.031-4.495 10.031-10.031S17.568 2 12.031 2zm0 18.25c-1.615 0-3.136-.45-4.444-1.229l-.318-.19-3.036.826.833-2.95-.208-.332a8.214 8.214 0 0 1-1.258-4.344c0-4.549 3.701-8.25 8.25-8.25 4.549 0 8.25 3.701 8.25 8.25 0 4.549-3.701 8.25-8.25 8.25zm4.845-6.24c-.265-.133-1.57-.775-1.813-.863-.243-.089-.42-.133-.598.133-.177.265-.686.863-.841 1.04-.155.177-.31.199-.575.066-.265-.133-1.121-.413-2.136-1.317-.79-.705-1.324-1.575-1.479-1.841-.155-.265-.017-.408.116-.541.12-.12.265-.31.398-.465.133-.155.177-.265.265-.442.089-.177.044-.332-.022-.465-.066-.133-.598-1.442-.819-1.975-.215-.52-.434-.449-.598-.458l-.51-.01c-.177 0-.465.066-.708.332-.243.265-.93.908-.93 2.215 0 1.307.952 2.57 1.085 2.747.133.177 1.874 2.862 4.541 4.015.635.274 1.13.438 1.517.561.638.203 1.218.174 1.677.105.512-.077 1.57-.642 1.792-1.262.221-.62.221-1.152.155-1.262-.066-.111-.243-.177-.508-.31z" />
            </svg>
            <span>Chat on WhatsApp</span>
          </a>

          <div className="text-[11px] text-charcoal-600 space-y-1.5 pt-1">
            <a href="tel:+923000000000" className="flex items-center gap-1.5 hover:text-forest-900">
              <Phone className="w-3.5 h-3.5 text-forest-700" />
              <span>+92 (300) 000-0000</span>
            </a>
            <div className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-forest-700" />
              <span>info@example.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
