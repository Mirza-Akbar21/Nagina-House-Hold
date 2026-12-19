'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Film,
} from 'lucide-react';

export interface BannerSlide {
  id: string;
  type: 'image' | 'video';
  image?: string;
  video?: string;
  title: string;
  subtitle: string;
  href: string;
  badge: string;
  alt: string;
}

const bannerSlides: BannerSlide[] = [
  {
    id: 'slide-video',
    type: 'video',
    video: '/banners/Kitchen-Accessories-Video.mp4',
    image: '/banners/Wipper-Banner.jpg', // fallback poster
    title: 'Kitchen Accessories Showcase',
    subtitle: 'Experience Precision Culinary & Household Essentials in Action',
    href: '/category/kitchen-accessories',
    badge: 'Featured Video Showcase',
    alt: 'TOP ONE NAGINA Kitchen Accessories Video Demonstration Banner',
  },
  {
    id: 'slide-lotion-pump',
    type: 'image',
    image: '/banners/Lotion-Pump-Banner.jpeg',
    title: 'Plain & Shiny Lotion Dispenser Pumps (24MM / 28MM)',
    subtitle: 'Precision Leak-Proof Dispensing Pumps for Cosmetics & Commercial Supply',
    href: '/category/sprayers-and-pumps',
    badge: 'Sprayers & Pumps',
    alt: 'Lotion Pump Banner',
  },
  {
    id: 'slide-bath-ball',
    type: 'image',
    image: '/banners/Bath-Ball-Banner.jpg',
    title: 'Deluxe Exfoliating Bath Balls & Loofahs',
    subtitle: 'High-Density Soft Mesh Poufs in Assorted Color Packs',
    href: '/category/bath-accessories',
    badge: 'Bath Accessories',
    alt: 'Bath Ball and Loofah Collection Banner',
  },
  {
    id: 'slide-cloths-hanger',
    type: 'image',
    image: '/banners/Cloths-Hanger-Banner.jpg',
    title: 'Rotating Multi-Clip Laundry Hangers',
    subtitle: 'Durable 360-Degree Hanging Airers for Everyday Garment Drying',
    href: '/category/laundry-accessories',
    badge: 'Laundry Accessories',
    alt: 'Cloths Hanger Collection Banner',
  },
  {
    id: 'slide-feeder-brush',
    type: 'image',
    image: '/banners/Feeder-Brush-Banner.jpg',
    title: 'Hygienic Feeder & Nipple Brushes',
    subtitle: 'Food-Safe Soft Nylon Bristles for Deep Bottle & Teat Cleaning',
    href: '/category/cleaning-accessories',
    badge: 'Baby & Bottle Care',
    alt: 'Feeder Brush Collection Banner',
  },
  {
    id: 'slide-wipper',
    type: 'image',
    image: '/banners/Wipper-Banner.jpg',
    title: 'Streak-Free Window & Glass Wipers',
    subtitle: 'Flexible Silicone Squeegees & Spray Wipers for Spotless Surfaces',
    href: '/category/cleaning-accessories',
    badge: 'Cleaning Accessories',
    alt: 'Window Wiper Collection Banner',
  },
];

const AUTOPLAY_INTERVAL = 6000; // 6 seconds for images
const VIDEO_AUTOPLAY_INTERVAL = 10000; // 10 seconds for video slide

export const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = bannerSlides.length;
  const currentSlide = bannerSlides[currentIndex];
  const isVideoSlide = currentSlide.type === 'video';

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Video playback management when switching slides
  useEffect(() => {
    if (isVideoSlide && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Auto-play was blocked or muted required
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play().catch(() => { });
          }
        });
    }
  }, [currentIndex, isVideoSlide]);

  // Automatic slide rotation
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalTime = isVideoSlide ? VIDEO_AUTOPLAY_INTERVAL : AUTOPLAY_INTERVAL;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide, isPaused, isVideoSlide]);

  // Touch Swipe Handlers for mobile & tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    setTouchStartX(null);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <section
      aria-label="Hero Banner Slider"
      className="relative bg-warm-100/60 pt-4 sm:pt-6 lg:pt-8 pb-6 sm:pb-8 lg:pb-10 border-b border-warm-400/80 overflow-hidden"
    >
      {/* Background ambient accents with continuous floating animation */}
      <div className="absolute top-0 right-1/4 w-[36rem] h-[36rem] bg-emerald-200/25 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-float-reverse pointer-events-none" />

      {/* Full-width container with generous wide spacing */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Banner Carousel Frame */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="group relative w-full aspect-[16/9] sm:min-h-[380px] md:min-h-[440px] bg-[#F4EFEA] rounded-2xl sm:rounded-3xl lg:rounded-[2rem] overflow-hidden shadow-premium border border-warm-400/90 select-none"
        >
          {/* Animated Slide Display */}
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full"
            >
              {/* Every banner is fully clickable */}
              <Link
                href={currentSlide.href}
                className="block relative w-full h-full overflow-hidden cursor-pointer"
                aria-label={`View details for ${currentSlide.title}`}
              >
                {/* Media Render: Video vs Image */}
                {currentSlide.type === 'video' && currentSlide.video ? (
                  <div className="relative w-full h-full bg-charcoal-900 overflow-hidden">
                    <video
                      ref={videoRef}
                      src={currentSlide.video}
                      poster={currentSlide.image}
                      autoPlay
                      muted={isMuted}
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover object-center"
                    />

                    {/* Mobile Slide Counter */}
                    <div className="absolute top-3 left-3 sm:hidden z-30 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wider">
                      {currentIndex + 1} / {totalSlides}
                    </div>

                    {/* Video Quick Controls (Mute/Unmute & Play/Pause) */}
                    <div className="absolute top-3 sm:top-6 right-3 sm:right-6 z-30 flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
                      <button
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause video' : 'Play video'}
                        title={isPlaying ? 'Pause' : 'Play'}
                        className="p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md shadow-md transition-transform active:scale-90"
                      >
                        {isPlaying ? (
                          <Pause className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                        )}
                      </button>

                      <button
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                        title={isMuted ? 'Unmute' : 'Mute'}
                        className="p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md shadow-md transition-transform active:scale-90"
                      >
                        {isMuted ? (
                          <VolumeX className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    {/* Mobile Slide Counter */}
                    <div className="absolute top-3 left-3 sm:hidden z-30 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wider">
                      {currentIndex + 1} / {totalSlides}
                    </div>

                    <Image
                      src={currentSlide.image || '/banners/Wipper-Banner.jpg'}
                      alt={currentSlide.alt}
                      fill
                      priority={currentIndex <= 1}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 95vw, 1536px"
                      className="w-full h-full object-contain sm:object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                {/* Subtle Edge Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />

                {/* Floating Bottom Info Pill (Tablet & Desktop; hidden on mobile so banner isn't covered) */}
                <div className="hidden sm:block absolute bottom-6 lg:bottom-8 left-6 lg:left-8 right-auto z-20 pointer-events-none">
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.35, ease: 'easeOut' }}
                    className="flex flex-row items-center justify-between gap-2.5 sm:gap-4 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md border border-warm-400/90 shadow-premium max-w-xl pointer-events-auto transition-transform duration-300 group-hover:translate-x-1 sheen-overlay"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                        <span className="text-[9px] sm:text-[11px] font-extrabold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 rounded-full bg-forest-900 text-white shadow-sm flex items-center gap-1.5">
                          {currentSlide.type === 'video' ? (
                            <Film className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          )}
                          <span>{currentSlide.badge}</span>
                        </span>
                        <span className="text-[11px] text-charcoal-400 font-medium hidden sm:inline">
                          Tap to view details
                        </span>
                      </div>
                      <h2 className="font-card font-bold text-xs sm:text-base lg:text-lg text-charcoal-900 truncate">
                        {currentSlide.title}
                      </h2>
                    </div>

                    <div className="inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 bg-forest-900 text-white rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold shadow-sm flex-shrink-0 group-hover:bg-forest-800 transition-colors">
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </div>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Left Navigation Arrow (Desktop Only) */}
          <button
            onClick={(e) => {
              e.preventDefault();
              prevSlide();
            }}
            aria-label="Previous banner slide"
            className="hidden sm:flex absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 rounded-full bg-white/90 hover:bg-white text-charcoal-800 hover:text-forest-900 shadow-premium backdrop-blur-md border border-warm-400/80 transition-all duration-200 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Right Navigation Arrow (Desktop Only) */}
          <button
            onClick={(e) => {
              e.preventDefault();
              nextSlide();
            }}
            aria-label="Next banner slide"
            className="hidden sm:flex absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 rounded-full bg-white/90 hover:bg-white text-charcoal-800 hover:text-forest-900 shadow-premium backdrop-blur-md border border-warm-400/80 transition-all duration-200 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Slide Indicator Dots (Desktop Only - Mobile Uses Counter) */}
          <div className="hidden sm:flex absolute bottom-4 sm:bottom-6 right-4 sm:right-8 z-30 items-center gap-2 bg-white/90 backdrop-blur-md px-3 sm:px-4 py-2 rounded-full border border-warm-400/80 shadow-md">
            {bannerSlides.map((slide, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={slide.id}
                  onClick={(e) => {
                    e.preventDefault();
                    goToSlide(index);
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 flex items-center justify-center ${isActive
                    ? 'w-7 sm:w-8 bg-forest-900 shadow-sm'
                    : 'w-2 sm:w-2.5 bg-charcoal-300 hover:bg-charcoal-500'
                    }`}
                />
              );
            })}

            {/* Slide Index Counter */}
            <span className="text-[10px] sm:text-[11px] font-bold text-forest-900 ml-1.5 pl-2 border-l border-warm-300">
              0{currentIndex + 1} / 0{totalSlides}
            </span>
          </div>

          {/* Auto-Rotation Progress Bar */}
          <div className="absolute top-0 inset-x-0 h-1 bg-black/10 z-30">
            <motion.div
              key={currentIndex}
              initial={{ width: '0%' }}
              animate={{ width: isPaused ? '0%' : '100%' }}
              transition={{
                duration: isPaused
                  ? 0
                  : (isVideoSlide ? VIDEO_AUTOPLAY_INTERVAL : AUTOPLAY_INTERVAL) / 1000,
                ease: 'linear',
              }}
              className="h-full bg-forest-900 shadow-sm"
            />
          </div>
        </div>

        {/* Interactive Banner Navigation Pills (Desktop & Tablet) */}
        <div className="hidden md:grid grid-cols-6 gap-3 mt-4">
          {bannerSlides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id}
                onClick={() => goToSlide(idx)}
                className={`group relative p-2.5 rounded-2xl border text-left transition-all duration-300 flex items-center gap-2.5 cursor-pointer ${isActive
                  ? 'bg-white border-forest-900 shadow-md ring-2 ring-forest-900/15 -translate-y-1'
                  : 'bg-white/80 hover:bg-white border-warm-400/90 hover:border-warm-500 shadow-2xs hover:-translate-y-0.5'
                  }`}
              >
                <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-[#F4EFEA] shrink-0 border border-warm-300">
                  <Image
                    src={slide.image || '/banners/slicer.jpg'}
                    alt={slide.title}
                    fill
                    className="object-cover"
                  />
                  {slide.type === 'video' && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white">
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className={`text-[9px] font-bold block uppercase tracking-wider truncate ${isActive ? 'text-forest-900' : 'text-charcoal-400 group-hover:text-charcoal-700'
                      }`}
                  >
                    {slide.badge}
                  </span>
                  <p
                    className={`text-xs font-semibold truncate ${isActive ? 'text-charcoal-900 font-bold' : 'text-charcoal-600'
                      }`}
                  >
                    {slide.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
