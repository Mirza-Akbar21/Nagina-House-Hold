'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Building2,
  Award,
  Users,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-8">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
          <span className="font-semibold text-charcoal-900">About TOP ONE NAGINA</span>
        </nav>

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-100 text-forest-900 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-forest-800" />
            <span>Our Heritage & Commitment to Quality</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-charcoal-900 tracking-tight leading-tight mb-6">
            Crafting Everyday Household Essentials Built to Last.
          </h1>
          <p className="text-base sm:text-lg text-charcoal-600 leading-relaxed">
            At <strong>TOP ONE NAGINA</strong>, our motto has guided every mould, filament, and product specification from day one: <em>&quot;For Those Who Ask Quality&quot;</em> (انکے لئے جو معیار طلب کرتے ہیں). We believe household items shouldn&apos;t be disposable or fragile—they should perform flawlessly every single day.
          </p>
        </div>

        {/* Brand Emblem & Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-white p-8 sm:p-12 rounded-3xl border border-warm-400 shadow-subtle">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border-4 border-forest-900/10 p-6 flex items-center justify-center bg-warm-100 shadow-premium">
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-forest-900 bg-white p-2">
                <Image
                  src="/brand/logo.png"
                  alt="Top One Nagina Official Mark"
                  fill
                  className="object-contain p-2"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900">
              The Top One Nagina Difference
            </h2>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              Founded to bridge the gap between high-end international kitchenware and everyday affordability in Pakistan, TOP ONE NAGINA has grown into a premier supplier of kitchen accessories, floor wipers, sanitary cleaning tools, and laundry drying accessories.
            </p>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              From our famous <em>Bruno Kitchen Master</em> mandoline slicers to high-reach telescopic solar panel cleaning wands, each product is engineered with virgin plastic polymers, rust-resistant stainless steel fasteners, and ultra-dense synthetic scrubbing bristles.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-forest-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal-900">Virgin Polymers Only</h4>
                  <p className="text-xs text-charcoal-500">Zero recycled brittle scrap for maximum drop-resistance.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-forest-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal-900">Precision Ergonomics</h4>
                  <p className="text-xs text-charcoal-500">Moulded for comfortable non-slip grip in soapy water.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-forest-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal-900">Wholesale Capability</h4>
                  <p className="text-xs text-charcoal-500">Standardized master packaging and container supply.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-forest-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal-900">Nationwide Reach</h4>
                  <p className="text-xs text-charcoal-500">Trusted in over 50+ cities across all 4 provinces.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-1">
              Guiding Principles
            </span>
            <h2 className="text-3xl font-display font-extrabold text-charcoal-900">
              Our Core Commitments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-warm-400 shadow-subtle">
              <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-charcoal-900 mb-2">
                Uncompromising Quality
              </h3>
              <p className="text-xs text-charcoal-500 leading-relaxed">
                We test every batch for heat tolerance, impact durability, and bristle retention so your household tools maintain their integrity through years of daily use.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-warm-400 shadow-subtle">
              <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-charcoal-900 mb-2">
                Fair & Honest Value
              </h3>
              <p className="text-xs text-charcoal-500 leading-relaxed">
                By manufacturing and supplying directly, we eliminate middleman markup, offering international-standard products at transparent factory-direct wholesale and B2B volume rates.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-warm-400 shadow-subtle">
              <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-charcoal-900 mb-2">
                Customer-First Relationships
              </h3>
              <p className="text-xs text-charcoal-500 leading-relaxed">
                Whether fulfilling a trial master carton order or shipping multiple truckloads of master cartons to wholesale distributors, we provide personal, prompt, and courteous service.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="p-8 sm:p-12 rounded-3xl bg-forest-900 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              Ready to Upgrade Your Household Essentials?
            </h3>
            <p className="text-xs sm:text-sm text-forest-200 max-w-xl">
              Explore our complete collection of 100+ kitchen, cleaning, bath, and laundry tools.
            </p>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              href="/shop"
              className="px-6 py-3.5 bg-accent text-charcoal-900 bg-[#82A88B] hover:bg-[#72987a] rounded-xl text-xs font-bold shadow-sm transition-all hover:scale-105"
            >
              Explore Collection
            </Link>
            <Link
              href="/wholesale"
              className="px-6 py-3.5 bg-forest-800 hover:bg-forest-700 text-white rounded-xl text-xs font-bold border border-forest-700 transition-colors"
            >
              Wholesale Enquiries
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
