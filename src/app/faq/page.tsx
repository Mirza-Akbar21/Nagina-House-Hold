'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, HelpCircle, Phone, ArrowRight } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  category: string;
  items: FAQItem[];
}

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({
    '0-0': true,
    '1-0': true,
  });

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const faqData: FAQCategory[] = [
    {
      category: 'Orders & B2B Delivery',
      items: [
        {
          question: 'How do I enquire about or order a product?',
          answer:
            'Explore our products, click on any item to view its detailed specifications and photos, and click "Contact on WhatsApp to Order". Our sales representative will instantly receive your product request with its item code and assist you with dispatch details.',
        },
        {
          question: 'What are the dispatch methods and transit timelines?',
          answer:
            'We dispatch orders nationwide across Pakistan. Deliveries to major cities (Lahore, Karachi, Islamabad, Rawalpindi) typically take 2-3 business days, while other cities and regional districts take 3-4 business days.',
        },
        {
          question: 'How do I confirm my order and arrange payment?',
          answer:
            'Order confirmation and payment arrangements (Cash on Delivery or Direct Bank Transfer / Raast) are finalized directly with our sales team via WhatsApp or telephone.',
        },
      ],
    },
    {
      category: 'Wholesale & Commercial Supply',
      items: [
        {
          question: 'Do you sell in bulk cartons and container quantities to wholesale buyers?',
          answer:
            'Yes! TOP ONE NAGINA is a major manufacturer and wholesale supplier. We supply master carton lots and container loads to supermarkets, wholesalers, department stores, and institutional buyers across all four provinces. Visit our Wholesale page or contact +92 (300) 000-0000.',
        },
        {
          question: 'Is there a minimum order quantity (MOQ) for wholesale supply?',
          answer:
            'Our standard wholesale consignments typically start at 10 master cartons (mixed items accepted for registered commercial accounts). Substantial volume rates apply for 50+, 100+, and container-level consignments.',
        },
        {
          question: 'Can you deliver wholesale freight directly to my city?',
          answer:
            'Yes, we coordinate reliable goods transport (biltee) to all transport terminals and commercial markets across Pakistan with sealed, shrink-wrapped packaging.',
        },
      ],
    },
    {
      category: 'Product Quality & Materials',
      items: [
        {
          question: 'What materials are used in TOP ONE NAGINA products?',
          answer:
            'We use virgin engineering polymers (polypropylene and ABS), high-grade stainless steel shafts and blades, and high-density crimped synthetic filaments. Our products are formulated to resist high humidity, soapy water, and regular wear without snapping.',
        },
        {
          question: 'Are kitchen items like the Bruno Slicer food-safe?',
          answer:
            'Yes. All kitchen tools, vegetable slicers, choppers, and feeder bottle brushes are manufactured from 100% BPA-free, food-grade virgin materials and food-safe stainless steel cutting edges.',
        },
      ],
    },
    {
      category: 'Returns, Exchanges & Warranty',
      items: [
        {
          question: 'What is your return and replacement policy?',
          answer:
            'We offer a 7-day hassle-free replacement guarantee. If any product arrives damaged in transit or defective, notify our customer support with your order number, and we will dispatch a replacement without delay.',
        },
        {
          question: 'How do I cancel or modify an order?',
          answer:
            'To cancel or modify an order before dispatch, please contact us via phone or WhatsApp at +92 (300) 000-0000 within 12 hours of placing the order.',
        },
      ],
    },
  ];

  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-8">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
          <span className="font-semibold text-charcoal-900">FAQ & Customer Help</span>
        </nav>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-1">
            Answers & Guidance
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal-900 tracking-tight mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-500">
            Find quick answers to common questions about our products, ordering, shipping, and wholesale supply.
          </p>
        </div>

        {/* Categories & Accordions */}
        <div className="space-y-10">
          {faqData.map((cat, catIdx) => (
            <div key={catIdx} className="bg-white rounded-3xl p-6 sm:p-8 border border-warm-400 shadow-subtle">
              <h2 className="text-lg font-display font-bold text-forest-900 mb-4 pb-3 border-b border-warm-300">
                {cat.category}
              </h2>

              <div className="space-y-3">
                {cat.items.map((item, itemIdx) => {
                  const key = `${catIdx}-${itemIdx}`;
                  const isOpen = !!openItems[key];

                  return (
                    <div
                      key={itemIdx}
                      className="rounded-2xl border border-warm-300 overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => toggleItem(key)}
                        className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-xs sm:text-sm font-bold text-charcoal-900 hover:bg-warm-100/50 transition-colors"
                      >
                        <span className="pr-4">{item.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-forest-800 transition-transform duration-200 flex-shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-5 pt-1 text-xs text-charcoal-600 leading-relaxed border-t border-warm-300/60 bg-warm-100/30">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions card */}
        <div className="mt-12 p-8 rounded-3xl bg-forest-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="font-display font-bold text-lg text-white mb-1">
              Still have a question?
            </h3>
            <p className="text-xs text-forest-200">
              Our customer support and wholesale team is ready to assist you.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 px-6 py-3 bg-accent text-charcoal-900 bg-[#82A88B] hover:bg-[#72987a] rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
          >
            Contact Customer Support
          </Link>
        </div>
      </div>
    </div>
  );
}
