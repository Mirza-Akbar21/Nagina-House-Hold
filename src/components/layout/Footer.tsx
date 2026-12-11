'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useUIStore } from '@/store/useUIStore';
import {
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  Truck,
  Building2,
  CheckCircle2,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { addToast } = useUIStore();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }
    setIsSubscribed(true);
    addToast('Thank you for subscribing to TOP ONE NAGINA announcements.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-charcoal-900 text-warm-300 pt-16 pb-8 border-t border-charcoal-800">
      {/* Top Value Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-charcoal-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-900/60 border border-forest-700/50 flex items-center justify-center flex-shrink-0 text-sage-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm mb-1">Authentic Quality</h4>
              <p className="text-xs text-charcoal-300 leading-relaxed">
                Engineered with high-grade virgin polymers & stainless components.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-900/60 border border-forest-700/50 flex items-center justify-center flex-shrink-0 text-sage-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm mb-1">Nationwide Dispatch</h4>
              <p className="text-xs text-charcoal-300 leading-relaxed">
                Reliable freight & courier dispatch across all major cities of Pakistan.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-900/60 border border-forest-700/50 flex items-center justify-center flex-shrink-0 text-sage-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm mb-1">Wholesale & Bulk Supply</h4>
              <p className="text-xs text-charcoal-300 leading-relaxed">
                Direct carton, container, and supermarket volume pricing.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-900/60 border border-forest-700/50 flex items-center justify-center flex-shrink-0 text-sage-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm mb-1">Hassle-Free Returns</h4>
              <p className="text-xs text-charcoal-300 leading-relaxed">
                7-day replacement and customer satisfaction guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-sage-400 bg-white p-0.5">
                <Image src="/brand/logo.png" alt="Top One Nagina Logo" fill className="object-contain" />
              </div>
              <div>
                <span className="font-display font-extrabold text-lg text-white tracking-tight leading-none block">
                  TOP ONE NAGINA
                </span>
                <span className="text-[10px] tracking-widest text-sage-400 uppercase font-semibold">
                  For Those Who Ask Quality
                </span>
              </div>
            </Link>

            <p className="text-xs text-charcoal-300 leading-relaxed mb-6 max-w-sm">
              Pakistan&apos;s trusted manufacturer and supplier of household essentials, kitchen accessories, cleaning squeegees, sanitary brushes, and laundry care. Designed for modern living with uncompromising quality.
            </p>

            {/* Newsletter */}
            <div className="max-w-sm">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                Join Our Newsletter
              </h5>
              <p className="text-[11px] text-charcoal-400 mb-3">
                Receive exclusive seasonal discounts, new product arrivals, and wholesale deals.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-charcoal-800 border border-charcoal-700 text-white placeholder:text-charcoal-500 focus:outline-none focus:border-sage-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-forest-800 hover:bg-forest-700 text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center active:scale-95 flex-shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {isSubscribed && (
                <p className="text-[11px] text-emerald-400 mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully!
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-4">
              Explore Products
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?filter=featured" className="hover:text-white transition-colors">
                  Featured Collection
                </Link>
              </li>
              <li>
                <Link href="/shop?filter=bestseller" className="hover:text-white transition-colors">
                  Best Selling Items
                </Link>
              </li>
              <li>
                <Link href="/wholesale" className="text-sage-400 font-semibold hover:text-white transition-colors">
                  Wholesale & B2B Inquiries
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Company
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/category/kitchen-accessories" className="hover:text-white transition-colors">
                  Kitchen Accessories
                </Link>
              </li>
              <li>
                <Link href="/category/cleaning-accessories" className="hover:text-white transition-colors">
                  Cleaning Accessories &amp; Wipers
                </Link>
              </li>
              <li>
                <Link href="/category/bath-accessories" className="hover:text-white transition-colors">
                  Bath Accessories &amp; Loofahs
                </Link>
              </li>
              <li>
                <Link href="/category/laundry-accessories" className="hover:text-white transition-colors">
                  Laundry Pegs &amp; Hangers
                </Link>
              </li>
              <li>
                <Link href="/category/sprayers-and-pumps" className="hover:text-white transition-colors">
                  Sprayers &amp; Dispenser Pumps
                </Link>
              </li>
              <li>
                <Link href="/category/filament" className="hover:text-white transition-colors">
                  Synthetic Brush Filaments
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div>
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-4">
              Customer Support
            </h4>
            <ul className="space-y-2.5 text-xs mb-6">
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="hover:text-white transition-colors">
                  Shipping & Returns Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Company
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>

            <div className="space-y-2 text-xs text-charcoal-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sage-400 flex-shrink-0" />
                <span>+92 (300) 000-0000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sage-400 flex-shrink-0" />
                <span>info@example.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment Badges */}
        <div className="pt-8 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-400">
          <p>© 2026 TOP ONE NAGINA. All Rights Reserved. &quot;For Those Who Ask Quality&quot;.</p>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="px-2.5 py-1 rounded-md bg-charcoal-800 border border-charcoal-700 text-charcoal-300">
              Cash on Delivery (COD)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-charcoal-800 border border-charcoal-700 text-charcoal-300">
              Direct Bank Transfer
            </span>
            <span className="px-2.5 py-1 rounded-md bg-charcoal-800 border border-charcoal-700 text-charcoal-300">
              B2B Wholesale Invoicing
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
