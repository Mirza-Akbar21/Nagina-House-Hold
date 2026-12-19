'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useUIStore } from '@/store/useUIStore';
import { products } from '@/data/products';
import { MegaMenu } from './MegaMenu';
import { getWhatsAppUrl } from '@/config/site';
import {
  Search,
  Menu,
  ChevronDown,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const Header: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { setIsMobileMenuOpen } = useUIStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMegaMenuEnter = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setIsMegaMenuOpen(true);
  };

  const handleMegaMenuLeave = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    megaMenuTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 150);
  };

  const handleMegaMenuCloseImmediate = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setIsMegaMenuOpen(false);
  };

  // Close when navigation route changes
  useEffect(() => {
    handleMegaMenuCloseImmediate();
  }, [pathname]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside or Escape to close search / mega menu dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchActive(false);
      }
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        handleMegaMenuCloseImmediate();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleMegaMenuCloseImmediate();
        setIsSearchActive(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Filter products for live search suggestions
  const searchResults = searchQuery.trim().length > 1
    ? products
        .filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchActive(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleMegaMenuLeave}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-premium border-b border-warm-400'
          : 'bg-white border-b border-warm-400/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 sm:gap-8">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl text-charcoal-700 hover:bg-warm-200 transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-shrink min-w-0 group">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-forest-900 bg-white shadow-subtle p-0.5 group-hover:scale-105 transition-transform flex-shrink-0">
              <Image
                src="/brand/logo.png"
                alt="Top One Nagina Official Seal"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-extrabold text-sm xs:text-base sm:text-lg tracking-tight text-forest-900 group-hover:text-forest-700 transition-colors leading-none truncate">
                TOP ONE NAGINA
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-widest text-charcoal-500 uppercase font-semibold mt-0.5 hidden xs:inline truncate">
                For Those Who Ask Quality
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar with Live Dropdown */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-md relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchActive(true);
                }}
                onFocus={() => setIsSearchActive(true)}
                placeholder="Search kitchenware, wipers, brushes, loofahs..."
                className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm rounded-full border border-warm-400 bg-warm-200/50 hover:bg-warm-200/80 focus:bg-white focus:outline-none focus:border-forest-900 focus:ring-1 focus:ring-forest-900 transition-all text-charcoal-900 placeholder:text-charcoal-400"
              />
              <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-3.5 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3.5 text-charcoal-400 hover:text-charcoal-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>

            {/* Live Autocomplete Dropdown */}
            {isSearchActive && searchQuery.trim().length > 1 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-hover border border-warm-400 overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="p-3 bg-warm-100 border-b border-warm-300 flex items-center justify-between text-xs text-charcoal-600">
                  <span className="font-semibold">Matching Products</span>
                  <span>{searchResults.length} results</span>
                </div>

                {searchResults.length === 0 ? (
                  <div className="p-6 text-center text-xs text-charcoal-500">
                    No products found matching &quot;{searchQuery}&quot;. Try searching for <em>peeler</em>, <em>wiper</em>, or <em>brush</em>.
                  </div>
                ) : (
                  <div className="divide-y divide-warm-300">
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={`/product/${item.id}`}
                        onClick={() => setIsSearchActive(false)}
                        className="flex items-center gap-3 p-3 hover:bg-forest-50/60 transition-colors"
                      >
                        <div className="relative w-12 h-12 rounded-xl bg-[#F4EFEA] flex-shrink-0 overflow-hidden border border-warm-300">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] text-forest-700 font-semibold uppercase tracking-wider">
                            {item.category}
                          </div>
                          <div className="text-xs font-semibold text-charcoal-900 truncate">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-forest-700 font-medium">
                            View Product Details →
                          </div>
                        </div>
                      </Link>
                    ))}

                    <Link
                      href={`/search?q=${encodeURIComponent(searchQuery)}`}
                      onClick={() => setIsSearchActive(false)}
                      className="flex items-center justify-center gap-1.5 p-3 text-xs font-bold text-forest-900 bg-warm-100/70 hover:bg-warm-200 transition-colors"
                    >
                      View all results for &quot;{searchQuery}&quot;
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Bar (Showcase WhatsApp CTA & Products Link) */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Mobile Search Icon */}
            <Link
              href="/search"
              className="md:hidden p-2.5 rounded-full hover:bg-warm-200 text-charcoal-700 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Direct WhatsApp CTA Button */}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 p-2 sm:px-3.5 sm:py-2 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full text-xs font-bold shadow-sm transition-all hover:scale-105 active:scale-95 shrink-0"
              title="Contact on WhatsApp"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.684 1.458 5.203L2.094 22l4.896-1.332A9.98 9.98 0 0 0 12.03 22c5.537 0 10.031-4.495 10.031-10.031S17.568 2 12.031 2zm0 18.25c-1.615 0-3.136-.45-4.444-1.229l-.318-.19-3.036.826.833-2.95-.208-.332a8.214 8.214 0 0 1-1.258-4.344c0-4.549 3.701-8.25 8.25-8.25 4.549 0 8.25 3.701 8.25 8.25 0 4.549-3.701 8.25-8.25 8.25zm4.845-6.24c-.265-.133-1.57-.775-1.813-.863-.243-.089-.42-.133-.598.133-.177.265-.686.863-.841 1.04-.155.177-.31.199-.575.066-.265-.133-1.121-.413-2.136-1.317-.79-.705-1.324-1.575-1.479-1.841-.155-.265-.017-.408.116-.541.12-.12.265-.31.398-.465.133-.155.177-.265.265-.442.089-.177.044-.332-.022-.465-.066-.133-.598-1.442-.819-1.975-.215-.52-.434-.449-.598-.458l-.51-.01c-.177 0-.465.066-.708.332-.243.265-.93.908-.93 2.215 0 1.307.952 2.57 1.085 2.747.133.177 1.874 2.862 4.541 4.015.635.274 1.13.438 1.517.561.638.203 1.218.174 1.677.105.512-.077 1.57-.642 1.792-1.262.221-.62.221-1.152.155-1.262-.066-.111-.243-.177-.508-.31z" />
              </svg>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* Products Direct Link */}
            <Link
              href="/shop"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 sm:py-2.5 bg-forest-900 hover:bg-forest-800 text-white rounded-full text-xs sm:text-sm font-bold shadow-sm transition-all hover:scale-105 active:scale-95"
            >
              <span>All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Primary Desktop Navigation Bar */}
        <nav className="hidden lg:flex items-center justify-between border-t border-warm-300 py-3 text-xs uppercase tracking-wider font-semibold">
          <div className="flex items-center gap-7">
            <Link
              href="/"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-800 hover:text-forest-900 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/shop"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-800 hover:text-forest-900 transition-colors"
            >
              Shop All
            </Link>

            {/* MegaMenu Trigger */}
            <div
              className="relative py-1"
              onMouseEnter={handleMegaMenuEnter}
              onMouseLeave={handleMegaMenuLeave}
            >
              <button
                onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                className={`flex items-center gap-1 uppercase tracking-wider transition-colors ${
                  isMegaMenuOpen ? 'text-forest-900' : 'text-charcoal-800 hover:text-forest-900'
                }`}
              >
                Categories
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <Link
              href="/category/kitchen-accessories"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-800 hover:text-forest-900 transition-colors"
            >
              Kitchen
            </Link>
            <Link
              href="/category/cleaning-accessories"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-800 hover:text-forest-900 transition-colors"
            >
              Cleaning
            </Link>
            <Link
              href="/category/bath-accessories"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-800 hover:text-forest-900 transition-colors"
            >
              Bath
            </Link>
            <Link
              href="/category/laundry-accessories"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-800 hover:text-forest-900 transition-colors"
            >
              Laundry
            </Link>
            <Link
              href="/category/sprayers-and-pumps"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-800 hover:text-forest-900 transition-colors"
            >
              Sprayers &amp; Pumps
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/wholesale"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-50 text-forest-900 font-bold hover:bg-forest-100 transition-colors text-[11px]"
            >
              <Sparkles className="w-3.5 h-3.5 text-sage-600" />
              Wholesale Enquiries
            </Link>
            <Link
              href="/about"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-600 hover:text-forest-900 transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onMouseEnter={handleMegaMenuCloseImmediate}
              className="text-charcoal-600 hover:text-forest-900 transition-colors"
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>

      {/* MegaMenu Component */}
      <MegaMenu
        isOpen={isMegaMenuOpen}
        onClose={handleMegaMenuCloseImmediate}
        onMouseEnter={handleMegaMenuEnter}
        onMouseLeave={handleMegaMenuLeave}
      />
    </header>
  );
};
