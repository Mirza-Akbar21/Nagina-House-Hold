'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';

export const FloatingActionHub: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
      setScrollProgress(currentProgress);
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = getWhatsAppUrl(
    'Hello TOP ONE NAGINA, I am exploring your online product showcase and would like to enquire about wholesale ordering.'
  );

  return (
    <div className="fixed bottom-6 right-5 sm:right-7 z-40 flex flex-col items-center gap-3 select-none">
      {/* Scroll to Top with Circular Progress */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 15 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="relative w-12 h-12 rounded-full bg-white text-forest-900 border border-warm-400 shadow-premium flex items-center justify-center group cursor-pointer"
          >
            {/* SVG Circular Progress Track */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="transparent"
                className="text-warm-300"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="transparent"
                strokeDasharray={125.6}
                strokeDashoffset={125.6 - (125.6 * scrollProgress) / 100}
                className="text-forest-900 transition-all duration-150"
              />
            </svg>
            <ArrowUp className="w-5 h-5 text-forest-900 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Animated WhatsApp CTA with Pulsing Radar Ring */}
      <div className="relative group">
        {/* Pulsing Radar Ring Behind Button */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-radar pointer-events-none opacity-75" />

        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] flex items-center justify-center transition-all duration-300 z-10"
          aria-label="Chat on WhatsApp with Top One Nagina"
        >
          {/* WhatsApp SVG Icon */}
          <svg className="w-7 h-7 sm:w-8 sm:h-8 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.684 1.458 5.203L2.094 22l4.896-1.332A9.98 9.98 0 0 0 12.03 22c5.537 0 10.031-4.495 10.031-10.031S17.568 2 12.031 2zm0 18.25c-1.615 0-3.136-.45-4.444-1.229l-.318-.19-3.036.826.833-2.95-.208-.332a8.214 8.214 0 0 1-1.258-4.344c0-4.549 3.701-8.25 8.25-8.25 4.549 0 8.25 3.701 8.25 8.25 0 4.549-3.701 8.25-8.25 8.25zm4.845-6.24c-.265-.133-1.57-.775-1.813-.863-.243-.089-.42-.133-.598.133-.177.265-.686.863-.841 1.04-.155.177-.31.199-.575.066-.265-.133-1.121-.413-2.136-1.317-.79-.705-1.324-1.575-1.479-1.841-.155-.265-.017-.408.116-.541.12-.12.265-.31.398-.465.133-.155.177-.265.265-.442.089-.177.044-.332-.022-.465-.066-.133-.598-1.442-.819-1.975-.215-.52-.434-.449-.598-.458l-.51-.01c-.177 0-.465.066-.708.332-.243.265-.93.908-.93 2.215 0 1.307.952 2.57 1.085 2.747.133.177 1.874 2.862 4.541 4.015.635.274 1.13.438 1.517.561.638.203 1.218.174 1.677.105.512-.077 1.57-.642 1.792-1.262.221-.62.221-1.152.155-1.262-.066-.111-.243-.177-.508-.31z" />
          </svg>

          {/* Active Status Pulse Dot */}
          <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-emerald-300 border-2 border-white rounded-full flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
          </span>
        </motion.a>

        {/* Hover Tooltip (Desktop) */}
        <div className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 px-3.5 py-2 rounded-2xl bg-charcoal-900 text-white text-xs font-semibold whitespace-nowrap shadow-premium opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none translate-x-2 group-hover:translate-x-0 hidden sm:flex items-center gap-2 border border-charcoal-700">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
          <span>Enquire on WhatsApp</span>
        </div>
      </div>
    </div>
  );
};
