'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Package, ShieldCheck, MapPin } from 'lucide-react';

interface StatItemProps {
  icon: React.ComponentType<{ className?: string }>;
  targetNumber: number;
  suffix?: string;
  label: string;
  description: string;
  delay: number;
}

const StatCounterItem: React.FC<StatItemProps> = ({
  icon: Icon,
  targetNumber,
  suffix = '',
  label,
  description,
  delay,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const stepTime = 25;
    const totalSteps = duration / stepTime;
    const increment = targetNumber / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetNumber]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative bg-white rounded-3xl p-6 sm:p-8 border border-warm-400/90 shadow-subtle hover:shadow-hover hover:border-forest-900/30 transition-all duration-300 flex flex-col justify-between overflow-hidden sheen-overlay"
    >
      {/* Soft background ambient gradient glow on hover */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-900 border border-forest-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-forest-900 group-hover:text-white transition-all duration-300 shadow-xs">
            <Icon className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-400 group-hover:text-forest-700 transition-colors">
            Verified Milestone
          </span>
        </div>

        <div className="flex items-baseline gap-1 mb-2">
          <span className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-forest-900 tracking-tight">
            {count}
          </span>
          <span className="font-heading font-bold text-2xl sm:text-3xl text-emerald-600">
            {suffix}
          </span>
        </div>

        <h4 className="font-display font-bold text-sm sm:text-base text-charcoal-900 mb-1">
          {label}
        </h4>
        <p className="text-xs text-charcoal-500 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-6 pt-3 border-t border-warm-300/80 flex items-center gap-1.5 text-[11px] font-semibold text-forest-800">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span>Enterprise Standard</span>
      </div>
    </motion.div>
  );
};

export const StatsCounter: React.FC = () => {
  const stats = [
    {
      icon: Award,
      targetNumber: 40,
      suffix: '+',
      label: 'Years of Excellence',
      description: 'Serving wholesalers, distributors, and families across Pakistan since inception.',
      delay: 0.1,
    },
    {
      icon: Package,
      targetNumber: 76,
      suffix: '+',
      label: 'Showcase Products',
      description: 'Strictly structured across 6 dedicated departments with master carton specs.',
      delay: 0.2,
    },
    {
      icon: ShieldCheck,
      targetNumber: 100,
      suffix: '%',
      label: 'Original Quality Guarantee',
      description: 'Crafted from virgin polymers, food-grade steel, and inspected batch lots.',
      delay: 0.3,
    },
    {
      icon: MapPin,
      targetNumber: 50,
      suffix: '+',
      label: 'Cities Freight Reach',
      description: 'Rapid dispatch to Karachi, Lahore, Rawalpindi, Peshawar, Multan, and beyond.',
      delay: 0.4,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-warm-200/60 border-b border-warm-400 relative overflow-hidden">
      {/* Decorative ambient background blur orbs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-100/50 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-amber-100/40 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <StatCounterItem key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};
