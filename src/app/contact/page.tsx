'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useUIStore } from '@/store/useUIStore';
import {
  Phone,
  Mail,
  Send,
  MessageCircle,
  Building2,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

export default function ContactPage() {
  const { addToast } = useUIStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Product Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      addToast('Please complete all required fields.', 'error');
      return;
    }
    setSubmitted(true);
    addToast('Thank you! Your message has been sent to our customer care team.', 'success');
  };

  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-8">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
          <span className="font-semibold text-charcoal-900">Contact Us</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-2">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-charcoal-900 tracking-tight leading-tight mb-4">
            We&apos;re Here to Help.
          </h1>
          <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
            Have questions regarding our products, order deliveries, or wholesale bulk supply? Reach out to our customer support or visit our wholesale display centers.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16 max-w-3xl">
          <div className="bg-white p-6 rounded-3xl border border-warm-400 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-charcoal-900 mb-1">
                Call / WhatsApp
              </h3>
              <p className="text-xs text-charcoal-500 mb-3">Direct customer line:</p>
            </div>
            <a
              href="tel:+923000000000"
              className="text-xs sm:text-sm font-bold text-forest-900 hover:underline"
            >
              +92 (300) 000-0000
            </a>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-warm-400 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-charcoal-900 mb-1">
                Email Inquiries
              </h3>
              <p className="text-xs text-charcoal-500 mb-3">General &amp; B2B inquiries:</p>
            </div>
            <a
              href="mailto:info@example.com"
              className="text-xs sm:text-sm font-bold text-forest-900 hover:underline"
            >
              info@example.com
            </a>
          </div>
        </div>

        {/* Contact Form & Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-warm-400 shadow-subtle">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-charcoal-900 mb-2">
              Send Us a Direct Message
            </h2>
            <p className="text-xs text-charcoal-500 mb-6">
              Fill in your contact information below and our team will get back to you promptly.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-forest-50 border border-forest-200 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-base text-charcoal-900">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-charcoal-600 max-w-sm mx-auto">
                  Thank you for reaching out. A customer support representative will review your message and reply via email or phone.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 bg-forest-900 text-white rounded-xl text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-charcoal-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Kamran Malik"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="kamran@example.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal-700 uppercase tracking-wider mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03001234567"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal-700 uppercase tracking-wider mb-1.5">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900 cursor-pointer"
                    >
                      <option value="Product Inquiry">Product Inquiry</option>
                      <option value="Wholesale Quotation">Wholesale &amp; Bulk Quotation</option>
                      <option value="Commercial Order Support">Commercial Order Support</option>
                      <option value="Returns & Replacement">Returns &amp; Replacement</option>
                      <option value="Feedback / Suggestion">Feedback / Suggestion</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-charcoal-700 uppercase tracking-wider mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your question, product inquiry, or feedback here..."
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-forest-900 hover:bg-forest-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-premium transition-all active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right: Wholesale Support Presentation */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-10 rounded-3xl border border-warm-400 shadow-subtle space-y-6">
            <h3 className="font-display font-bold text-base text-charcoal-900 pb-3 border-b border-warm-300">
              Wholesale &amp; Distribution Support
            </h3>

            <div className="p-4 rounded-2xl bg-forest-50/70 border border-forest-100 text-xs text-charcoal-700 space-y-2">
              <div className="font-bold text-forest-900 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-forest-700" />
                Regional Wholesalers & Dealers
              </div>
              <p className="text-charcoal-600 leading-relaxed">
                We have registered dealer counters and dispatch warehouses in Karachi, Rawalpindi/Islamabad, Faisalabad, and Peshawar. Contact us for the nearest authorized dealer in your city.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
