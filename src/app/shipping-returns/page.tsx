'use client';

import React from 'react';
import Link from 'next/link';
import { Truck, RotateCcw, ShieldCheck, PackageCheck, ChevronRight, ArrowRight } from 'lucide-react';

export default function ShippingReturnsPage() {
  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-8">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
          <span className="font-semibold text-charcoal-900">Shipping & Returns Policy</span>
        </nav>

        {/* Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-2">
            Store Policies
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal-900 tracking-tight mb-4">
            Shipping, Delivery & Returns
          </h1>
          <p className="text-sm text-charcoal-600 leading-relaxed">
            Transparent, dependable, and swift delivery guidelines across all cities and regions of Pakistan.
          </p>
        </div>

        {/* Content Cards */}
        <div className="space-y-8">
          {/* Section 1: Shipping Guidelines */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-warm-400 shadow-subtle space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-warm-300">
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-900 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-charcoal-900">
                1. B2B &amp; Wholesale Dispatch Coverage
              </h2>
            </div>

            <div className="text-xs sm:text-sm text-charcoal-600 leading-relaxed space-y-3">
              <p>
                TOP ONE NAGINA delivers nationwide to all residential, commercial, and rural postal addresses throughout Pakistan using leading courier logistics services (TCS, Leopards, Trax, Call Courier).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-2xl bg-forest-50 border border-forest-100">
                  <div className="font-bold text-forest-900 text-sm mb-1">Direct Courier Dispatch</div>
                  <p className="text-xs text-charcoal-600">
                    Standard and wholesale orders are dispatched via trusted courier networks with doorstep delivery and parcel tracking.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-warm-100 border border-warm-300">
                  <div className="font-bold text-charcoal-900 text-sm mb-1">Wholesale Freight Logistics</div>
                  <p className="text-xs text-charcoal-600">
                    Bulk and carton shipments are dispatched via dedicated cargo transport (bilty / goods transport) to your local terminal.
                  </p>
                </div>
              </div>

              <h4 className="font-bold text-charcoal-900 pt-2">Estimated Transit Timelines:</h4>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li><strong>Major Hubs (Lahore, Karachi, Islamabad, Rawalpindi):</strong> 2 to 3 business days.</li>
                <li><strong>Other Cities (Faisalabad, Multan, Gujranwala, Sialkot, Peshawar, Quetta):</strong> 3 to 4 business days.</li>
                <li><strong>Remote / Rural Districts:</strong> 4 to 5 business days.</li>
              </ul>
            </div>
          </div>

          {/* Section 2: Returns & Replacement Policy */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-warm-400 shadow-subtle space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-warm-300">
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-900 flex items-center justify-center">
                <RotateCcw className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-charcoal-900">
                2. 7-Day Hassle-Free Replacement Policy
              </h2>
            </div>

            <div className="text-xs sm:text-sm text-charcoal-600 leading-relaxed space-y-3">
              <p>
                We stand behind our motto <em>&quot;For Those Who Ask Quality&quot;</em>. If your product arrives in a defective, damaged, or incorrect condition:
              </p>

              <ol className="list-decimal pl-5 space-y-2 text-xs">
                <li>
                  <strong>Notification Window:</strong> Contact our customer support team within <strong>7 days</strong> of parcel receipt via WhatsApp or email with your Order Reference Number and clear photographs of the defect.
                </li>
                <li>
                  <strong>Inspection & Verification:</strong> Our quality assurance team will inspect the claim within 24 hours.
                </li>
                <li>
                  <strong>Free Immediate Replacement:</strong> We will dispatch a fresh replacement item to your doorstep free of shipping charges.
                </li>
              </ol>
            </div>
          </div>

          {/* Section 3: Wholesale Freight Terms */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-warm-400 shadow-subtle space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-warm-300">
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-900 flex items-center justify-center">
                <PackageCheck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-charcoal-900">
                3. B2B Wholesale & Freight Consignments
              </h2>
            </div>

            <div className="text-xs sm:text-sm text-charcoal-600 leading-relaxed space-y-3">
              <p>
                For registered commercial wholesalers, distributors, and institutional buyers ordering master cartons or container quantities:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li>Wholesale consignments are dispatched via commercial goods transport (biltee).</li>
                <li>Consignment tracking biltee receipts are shared immediately upon dispatch.</li>
                <li>Custom freight insurance and expedited trucking options available upon request.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="mt-12 p-8 rounded-3xl bg-forest-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-base text-white">
              Need assistance with an existing order?
            </h3>
            <p className="text-xs text-forest-200">
              Reach out to our dedicated support team directly for assistance.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 px-6 py-2.5 bg-accent text-charcoal-900 bg-[#82A88B] hover:bg-[#72987a] rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
          >
            Contact Customer Support
          </Link>
        </div>
      </div>
    </div>
  );
}
