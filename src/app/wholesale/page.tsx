'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useUIStore } from '@/store/useUIStore';
import {
  Building2,
  Package,
  Truck,
  Percent,
  ShieldCheck,
  ChevronRight,
  CheckCircle2,
  Send,
  Phone,
  Mail,
  FileSpreadsheet,
} from 'lucide-react';

export default function WholesalePage() {
  const { addToast } = useUIStore();

  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [categoryInterest, setCategoryInterest] = useState('All Categories');
  const [estimatedQuantity, setEstimatedQuantity] = useState('10 - 50 Cartons');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !contactPerson || !email || !phone) {
      addToast('Please fill all required business enquiry fields', 'error');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
      addToast('Wholesale enquiry submitted successfully! Our commercial representative will reach out.', 'success');
    }, 1000);
  };

  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-8">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
          <span className="font-semibold text-charcoal-900">Wholesale & B2B Inquiries</span>
        </nav>

        {/* Hero Section */}
        <div className="rounded-3xl bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white p-8 sm:p-12 lg:p-16 mb-16 relative overflow-hidden shadow-hover">
          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-800 text-sage-300 text-xs font-semibold mb-6">
              <Building2 className="w-3.5 h-3.5" />
              <span>Commercial & Institutional Supply Division</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight mb-4">
              Direct Factory Wholesale & Bulk Purchasing
            </h1>

            <p className="text-sm sm:text-base text-forest-100 leading-relaxed mb-8">
              TOP ONE NAGINA supplies leading commercial chains, department stores, wholesalers, and institutional buyers across Pakistan. We offer master carton quotations, custom container consignments, and dedicated dispatch support.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-forest-800/60 border border-forest-700/60">
                <Percent className="w-6 h-6 text-sage-300 mb-2" />
                <div className="text-sm font-bold text-white">Tiered Pricing</div>
                <div className="text-xs text-forest-200">Volume margins</div>
              </div>
              <div className="p-4 rounded-2xl bg-forest-800/60 border border-forest-700/60">
                <Package className="w-6 h-6 text-sage-300 mb-2" />
                <div className="text-sm font-bold text-white">Master Cartons</div>
                <div className="text-xs text-forest-200">Protected packaging</div>
              </div>
              <div className="p-4 rounded-2xl bg-forest-800/60 border border-forest-700/60">
                <Truck className="w-6 h-6 text-sage-300 mb-2" />
                <div className="text-sm font-bold text-white">Direct Freight</div>
                <div className="text-xs text-forest-200">Fast provincial transit</div>
              </div>
              <div className="p-4 rounded-2xl bg-forest-800/60 border border-forest-700/60">
                <ShieldCheck className="w-6 h-6 text-sage-300 mb-2" />
                <div className="text-sm font-bold text-white">OEM Quality</div>
                <div className="text-xs text-forest-200">Consistent grade</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Form + Commercial Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Wholesale Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-warm-400 shadow-subtle">
            <div className="pb-6 mb-6 border-b border-warm-300">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-charcoal-900 mb-1">
                Wholesale Inquiry & Quotation Form
              </h2>
              <p className="text-xs text-charcoal-500">
                Submit your business requirements below to receive a formal wholesale rate-sheet and availability schedule within 24 business hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-forest-50 border border-forest-200 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-lg text-charcoal-900">
                  Enquiry Received!
                </h3>
                <p className="text-xs text-charcoal-600 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{contactPerson}</strong> from <strong>{businessName}</strong>. Your inquiry has been routed to our B2B commercial desk. A representative will contact you via phone or WhatsApp shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2 bg-forest-900 text-white rounded-xl text-xs font-semibold"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Business / Store Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Al-Madina Supermarket"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Contact Person Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="e.g. Tariq Mehmood"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="orders@yourbusiness.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0300-1234567"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lahore / Gujranwala / Karachi"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Product Category of Interest
                    </label>
                    <select
                      value={categoryInterest}
                      onChange={(e) => setCategoryInterest(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900 cursor-pointer"
                    >
                      <option value="All Categories">All Product Categories</option>
                      <option value="Kitchen Accessories">Kitchen Accessories & Slicers</option>
                      <option value="Cleaning Products & Wipers">Cleaning Products & Wipers</option>
                      <option value="Bathroom & Bath Loofahs">Bathroom Accessories & Loofahs</option>
                      <option value="Laundry Pegs & Hangers">Laundry Pegs & Drying Racks</option>
                      <option value="Solar Washing Brushes">Specialized Solar Cleaning Brushes</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Estimated Order Volume
                    </label>
                    <select
                      value={estimatedQuantity}
                      onChange={(e) => setEstimatedQuantity(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900 cursor-pointer"
                    >
                      <option value="Trial Order (1 - 5 Cartons)">Trial Order (1 - 5 Cartons)</option>
                      <option value="Small Commercial (10 - 50 Cartons)">Small Commercial (10 - 50 Cartons)</option>
                      <option value="Medium Wholesale (50 - 200 Cartons)">Medium Wholesale (50 - 200 Cartons)</option>
                      <option value="Large Container Consignment (200+ Cartons)">Large Container Consignment (200+ Cartons)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Specific Products or Custom Notes
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mention specific items (e.g., Bruno Kitchen Master, Spray Wipers, Cloth Clips 24-pack), delivery destination, or questions..."
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-forest-900 hover:bg-forest-800 disabled:opacity-75 text-white rounded-xl text-xs sm:text-sm font-bold shadow-premium transition-all active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Submit Wholesale Inquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Right: Wholesale Benefits & Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warm-400 shadow-subtle space-y-4">
              <h3 className="font-display font-bold text-base text-charcoal-900 pb-3 border-b border-warm-300">
                Direct Commercial Desk
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Prefer to speak directly with our commercial director or wholesale logistics team? Contact us right away:
              </p>

              <div className="space-y-3 text-xs">
                <a
                  href="tel:+923000000000"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-warm-100 hover:bg-warm-200 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-forest-900 text-white flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-charcoal-900">+92 (300) 000-0000</div>
                    <div className="text-[11px] text-charcoal-500">Wholesale Hotlines & WhatsApp</div>
                  </div>
                </a>

                <a
                  href="mailto:wholesale@example.com"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-warm-100 hover:bg-warm-200 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-forest-900 text-white flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-charcoal-900">wholesale@example.com</div>
                    <div className="text-[11px] text-charcoal-500">Corporate Quotes & RFP</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Wholesale Advantages Box */}
            <div className="bg-forest-900 text-white rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="font-display font-bold text-base text-white">
                Wholesale Buyer Advantages
              </h3>
              <ul className="space-y-2.5 text-xs text-forest-100">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sage-300 flex-shrink-0 mt-0.5" />
                  <span>Exclusive volume trade rates on standard master carton lots.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sage-300 flex-shrink-0 mt-0.5" />
                  <span>Door-to-door goods transport to Karachi, Lahore, Rawalpindi, Peshawar, Multan, and remote districts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sage-300 flex-shrink-0 mt-0.5" />
                  <span>GST invoicing, NTN billing, and verifiable commercial paper trails.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sage-300 flex-shrink-0 mt-0.5" />
                  <span>Consistent batch colors and shrink-wrapped master cartons to ensure zero damage in freight.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
