import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const HeroSlider: React.FC = () => {
  const { heroSlides, navigateTo, setSelectedCategoryFilter } = useStore();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlides = heroSlides.filter((s) => s.isActive);

  // Autoplay with pause on hover
  useEffect(() => {
    if (activeSlides.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeSlides.length, isPaused]);

  if (activeSlides.length === 0) return null;

  const currentSlide = activeSlides[currentSlideIndex];

  const handleCtaClick = () => {
    if (currentSlide.categoryFilter) {
      setSelectedCategoryFilter(currentSlide.categoryFilter);
    }
    navigateTo('shop');
  };

  return (
    <section 
      className="relative w-full h-[70vh] sm:h-[80vh] lg:h-[88vh] bg-[#021C10] overflow-hidden select-none border-b border-[#DFB76C]/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 1. Full Background Slide Images */}
      {activeSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Background Image with Cinematic subtle zoom */}
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover object-top sm:object-center transition-transform duration-[10000ms] ease-out ${
              idx === currentSlideIndex ? 'scale-105' : 'scale-100'
            }`}
            referrerPolicy="no-referrer"
          />
          {/* Luxury Gradient Scrim for high-contrast typography readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#021C10] via-black/55 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021C10]/90 via-black/50 to-transparent" />
        </div>
      ))}

      {/* 2. Content Container (Side Luxury Haute Couture Lockup) */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-8 sm:px-16 lg:px-20 flex flex-col justify-end pb-14 sm:pb-20 text-left items-start">
        <div className="max-w-2xl sm:max-w-3xl">
          {/* Subtitle / Kicker */}
          <div className="flex items-center gap-2.5 mb-2.5 sm:mb-3.5">
            <span className="w-8 h-[1px] bg-[#DFB76C]" />
            <span className="text-[#DFB76C] font-bold text-xs sm:text-sm tracking-[0.2em] uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#DFB76C]" />
              {currentSlide.subtitle}
            </span>
          </div>

          {/* Main Display Headline */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight break-words drop-shadow-xl">
            {currentSlide.title}
          </h1>

          {/* Tagline */}
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-neutral-200 font-normal max-w-xl leading-relaxed drop-shadow-md">
            {currentSlide.tagline}
          </p>

          {/* Dual Action CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handleCtaClick}
              className="px-6 sm:px-8 py-3 sm:py-3.5 bg-[#042918] hover:bg-[#063A22] text-[#F5E5BE] text-xs sm:text-sm font-bold tracking-wider uppercase rounded-sm transition-all duration-300 shadow-xl flex items-center gap-2 border border-[#DFB76C] active:scale-95 group cursor-pointer"
            >
              <span>{currentSlide.ctaText}</span>
              <ArrowRight className="w-4 h-4 text-[#DFB76C] transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => {
                setSelectedCategoryFilter('All');
                navigateTo('shop');
              }}
              className="px-6 sm:px-8 py-3 sm:py-3.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white text-xs sm:text-sm font-bold tracking-wider uppercase rounded-sm transition-all duration-300 border border-white/30 hover:border-[#DFB76C] active:scale-95 cursor-pointer"
            >
              View All 150+ Designs
            </button>
          </div>
        </div>
      </div>

      {/* 3. Slider Navigation Arrows */}
      {activeSlides.length > 1 && (
        <>
          <button
            onClick={() =>
              setCurrentSlideIndex((prev) => (prev === 0 ? activeSlides.length - 1 : prev - 1))
            }
            className="hidden sm:flex absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-[#042918] text-white/80 hover:text-white backdrop-blur-md transition-all border border-[#DFB76C]/40 hover:scale-105 cursor-pointer shadow-lg items-center justify-center"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-[#DFB76C]" />
          </button>

          <button
            onClick={() =>
              setCurrentSlideIndex((prev) => (prev + 1) % activeSlides.length)
            }
            className="hidden sm:flex absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-[#042918] text-white/80 hover:text-white backdrop-blur-md transition-all border border-[#DFB76C]/40 hover:scale-105 cursor-pointer shadow-lg items-center justify-center"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-[#DFB76C]" />
          </button>

          {/* Slide Indicator Dots */}
          <div className="absolute bottom-5 right-6 sm:bottom-7 sm:right-12 z-30 flex items-center gap-2">
            {activeSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentSlideIndex ? 'w-8 bg-[#DFB76C] shadow-sm' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};
