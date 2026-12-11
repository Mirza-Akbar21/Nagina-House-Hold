'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';

export const FloatingWhatsApp: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const whatsappUrl = getWhatsAppUrl(
    'Hello TOP ONE NAGINA, I am exploring your online product showcase and would like to enquire about wholesale ordering.'
  );

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        const current = totalScroll > 0 ? Math.round((window.scrollY / totalScroll) * 100) : 0;
        setScrollProgress((prev) => (Math.abs(prev - current) >= 2 ? current : prev));
        setShowScrollTop(window.scrollY > 280);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Interactive Floating Hub"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-40 flex flex-col items-center gap-3 select-none pointer-events-none"
    >
      {/* Scroll Back to Top Button with Circular Progress Track */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 15 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="pointer-events-auto relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-forest-900 border border-warm-400 shadow-premium flex items-center justify-center group cursor-pointer"
          >
            {/* SVG Circular Progress Track */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="19"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="transparent"
                className="text-warm-300/80"
              />
              <circle
                cx="24"
                cy="24"
                r="19"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="transparent"
                strokeDasharray={119.38}
                strokeDashoffset={119.38 - (119.38 * scrollProgress) / 100}
                className="text-forest-900 transition-all duration-100"
              />
            </svg>
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-forest-900 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2.5">
        {/* Tooltip / Label that shows on hover on desktop */}
        <div
          className={`hidden sm:flex items-center gap-2 bg-charcoal-900 text-white px-4 py-2.5 rounded-full shadow-premium border border-charcoal-700 text-xs font-bold transition-all duration-300 ${
            isHovered
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-3 pointer-events-none'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
          <span>Chat on WhatsApp</span>
        </div>

        {/* Floating Action WhatsApp Button with Pulsing Radar Ring */}
        <div className="relative pointer-events-auto group">
          {/* Pulsing Radar Ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-radar pointer-events-none opacity-60" />

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Contact TOP ONE NAGINA on WhatsApp"
            className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-all duration-300 focus:outline-none z-10"
          >
            {/* WhatsApp Official Vector Icon */}
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
            >
              <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.905.534 3.684 1.458 5.203L2.094 22l4.896-1.332A9.98 9.98 0 0 0 12.03 22c5.537 0 10.031-4.495 10.031-10.031S17.568 2 12.031 2zm0 18.25c-1.615 0-3.136-.45-4.444-1.229l-.318-.19-3.036.826.833-2.95-.208-.332a8.214 8.214 0 0 1-1.258-4.344c0-4.549 3.701-8.25 8.25-8.25 4.549 0 8.25 3.701 8.25 8.25 0 4.549-3.701 8.25-8.25 8.25zm4.845-6.24c-.265-.133-1.57-.775-1.813-.863-.243-.089-.42-.133-.598.133-.177.265-.686.863-.841 1.04-.155.177-.31.199-.575.066-.265-.133-1.121-.413-2.136-1.317-.79-.705-1.324-1.575-1.479-1.841-.155-.265-.017-.408.116-.541.12-.12.265-.31.398-.465.133-.155.177-.265.265-.442.089-.177.044-.332-.022-.465-.066-.133-.598-1.442-.819-1.975-.215-.52-.434-.449-.598-.458l-.51-.01c-.177 0-.465.066-.708.332-.243.265-.93.908-.93 2.215 0 1.307.952 2.57 1.085 2.747.133.177 1.874 2.862 4.541 4.015.635.274 1.13.438 1.517.561.638.203 1.218.174 1.677.105.512-.077 1.57-.642 1.792-1.262.221-.62.221-1.152.155-1.262-.066-.111-.243-.177-.508-.31z" />
            </svg>

            {/* Active Live Status Dot */}
            <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-emerald-300 border-2 border-white rounded-full flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
            </span>
          </motion.a>
        </div>
      </div>
    </aside>
  );
};
