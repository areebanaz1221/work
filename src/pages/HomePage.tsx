import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Clock, ShieldCheck, Flame, Scissors, Star, ChevronLeft, ChevronRight, Crown } from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { OfferSection } from '../components/OfferSection';
import { CategoryGrid } from '../components/CategoryGrid';
import { ProductCard } from '../components/ProductCard';
import { CustomerReviews } from '../components/CustomerReviews';
import { InstagramFeed } from '../components/InstagramFeed';
import { useStore } from '../context/StoreContext';
import { ATELIER_IMAGE } from '../services/seedData';

export const HomePage: React.FC = () => {
  const { products, activeCategories, navigateTo, setSelectedCategoryFilter, settings } = useStore();

  const [activeHomeTab, setActiveHomeTab] = useState<string>('All');

  // Dynamically built from activeCategories so empty categories never appear anywhere
  const homeTabs = [
    { label: `All Collections (${products.length})`, category: 'All' },
    ...activeCategories.map((c) => ({
      label: c.name,
      category: c.name
    }))
  ];

  // Flash Sale Countdown Timer
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 19
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = products.filter((p) => p.isFeatured);
  const displayedFeatured = (activeHomeTab === 'All'
    ? (featuredProducts.length > 0 ? featuredProducts : products)
    : products.filter((p) => p.category === activeHomeTab)
  ).slice(0, 6);

  const flashSaleProducts = products.filter((p) => p.isFlashSale).slice(0, 4);
  const comboProducts = products.filter((p) => p.isComboDeal || p.category === 'Stoles & Sheilas' || p.category === 'Magnetic Pins & Brooches').slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="w-full">
      {/* 1. Hero Luxury Slider */}
      <HeroSlider />

      {/* 2. Offer Section Guarantee Cards */}
      <OfferSection />

      {/* 3. Category Grid Showcase */}
      <CategoryGrid />

      {/* 4. Featured Haute Couture Collection */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section 4 Header - Centered & Bold */}
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[#DFB76C] text-xs font-bold tracking-[0.25em] uppercase">
              Handpicked Masterpieces
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042918] mt-2 break-words">
              Featured Haute Couture
            </h2>
            <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3" />
          </div>

          {/* Curated Collection Filter Tabs with Left & Right Arrows */}
          <div className="mb-8 flex items-center gap-2 bg-[#FBF9F5] p-2 rounded-xl border border-neutral-200 shadow-xs">
            <button
              onClick={() => {
                const el = document.getElementById('home-featured-tabs');
                el?.scrollBy({ left: -220, behavior: 'smooth' });
              }}
              className="p-1.5 sm:p-2 rounded-full bg-white border border-[#DFB76C] text-neutral-800 hover:bg-[#042918] hover:text-white transition-all shadow-xs shrink-0 flex items-center justify-center cursor-pointer"
              aria-label="Previous tabs"
            >
              <ChevronLeft className="w-4 h-4 text-[#DFB76C]" />
            </button>

            <div
              id="home-featured-tabs"
              className="flex items-center gap-2 overflow-x-auto scroll-smooth scrollbar-none py-1 flex-1"
            >
              {homeTabs.map((tab) => {
                const isSelected = activeHomeTab === tab.category;
                return (
                  <button
                    key={tab.label}
                    onClick={() => setActiveHomeTab(tab.category)}
                    className={`text-xs uppercase tracking-wider font-semibold whitespace-nowrap px-4 py-2 rounded-full border transition-all duration-300 shrink-0 flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#042918] to-[#0A3C26] text-[#F5E5BE] border-[#DFB76C] shadow-md font-bold ring-1 ring-[#DFB76C]'
                        : 'bg-white/90 backdrop-blur-xs text-neutral-700 border-neutral-200/90 hover:border-[#DFB76C] hover:text-[#042918] hover:shadow-xs'
                    }`}
                  >
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#DFB76C] animate-pulse" />}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('home-featured-tabs');
                el?.scrollBy({ left: 220, behavior: 'smooth' });
              }}
              className="p-1.5 sm:p-2 rounded-full bg-white border border-[#DFB76C] text-neutral-800 hover:bg-[#042918] hover:text-white transition-all shadow-xs shrink-0 flex items-center justify-center cursor-pointer"
              aria-label="Next tabs"
            >
              <ChevronRight className="w-4 h-4 text-[#DFB76C]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayedFeatured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Flash Sale with Live Countdown */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#0C0C0C] via-[#111111] to-[#091811] text-white relative overflow-hidden border-y border-[#DFB76C]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section 5 Header - Centered & Bold */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-[#DFB76C] text-xs font-bold uppercase tracking-wider mb-2">
              <Flame className="w-4 h-4" />
              <span>Limited Atelier Window</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white break-words">
              Exclusive Flash Sale Edition
            </h2>
            <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3 mb-2" />
            <p className="text-xs sm:text-sm text-neutral-300 mt-2 max-w-lg mx-auto leading-relaxed">
              Complimentary matching Silk Stole and 20% privilege savings on selected signature pieces and evening wear.
            </p>

            {/* Countdown Boxes with Glassmorphic Luxury Finish - Centered */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 font-mono mt-6">
              <div className="flex flex-col items-center bg-black/50 backdrop-blur-md border border-[#DFB76C]/50 px-3 sm:px-4 py-2 sm:py-3 rounded-md min-w-[64px] sm:min-w-[74px] shadow-lg">
                <span className="text-xl sm:text-3xl font-bold text-[#DFB76C] tabular-nums">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase text-neutral-300 font-sans tracking-widest mt-0.5">Hours</span>
              </div>
              <span className="text-xl sm:text-2xl text-[#DFB76C] font-bold animate-pulse">:</span>
              <div className="flex flex-col items-center bg-black/50 backdrop-blur-md border border-[#DFB76C]/50 px-3 sm:px-4 py-2 sm:py-3 rounded-md min-w-[64px] sm:min-w-[74px] shadow-lg">
                <span className="text-xl sm:text-3xl font-bold text-[#DFB76C] tabular-nums">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase text-neutral-300 font-sans tracking-widest mt-0.5">Mins</span>
              </div>
              <span className="text-xl sm:text-2xl text-[#DFB76C] font-bold animate-pulse">:</span>
              <div className="flex flex-col items-center bg-black/50 backdrop-blur-md border border-[#DFB76C]/50 px-3 sm:px-4 py-2 sm:py-3 rounded-md min-w-[64px] sm:min-w-[74px] shadow-lg">
                <span className="text-xl sm:text-3xl font-bold text-[#DFB76C] tabular-nums">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase text-neutral-300 font-sans tracking-widest mt-0.5">Secs</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashSaleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 Stoles, Magnetic Pins & Abaya Combo Deals Showcase */}
      <section className="py-14 sm:py-20 bg-[#FAF9F6] border-y border-[#DFB76C]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section 5.5 Header - Centered & Bold */}
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-12">
            <div className="inline-flex items-center justify-center gap-2 text-[#042918] text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-[#DFB76C]" />
              <span>Curated Accessories & Complete Sets</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-[#042918] mt-2 whitespace-normal sm:whitespace-nowrap">
              Couture Ensembles & Fine Accessories
            </h2>
            <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3 mb-2" />
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-xl mx-auto leading-relaxed">
              Elevate your silhouette with pure Italian silk stoles, gold magnetic clasps, and pre-styled 3-piece combo bundles with up to 20% savings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {comboProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Atelier Craftsmanship Heritage Banner */}
      <section className="py-20 sm:py-28 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Visual Atelier Photo */}
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl border border-[#DFB76C]/40">
              <img
                src={ATELIER_IMAGE}
                alt="Artisan hands embroidering gold bullion thread on pure luxury crepe"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-wider text-[#DFB76C] font-semibold">
                  Atelier Heritage & Craft
                </span>
                <p className="font-serif text-lg mt-1">
                  Over 40 hours of hand needlework in every bespoke evening & luxury piece.
                </p>
              </div>
            </div>

            {/* Textual Narrative */}
            <div className="flex flex-col justify-center">
              <span className="text-[#DFB76C] text-xs font-bold tracking-[0.25em] uppercase">
                Artisanal Integrity
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#042918] mt-2 leading-snug break-words">
                Where Modesty Meets Master Tailoring
              </h2>
              <div className="w-16 h-0.5 bg-[#DFB76C] mt-3 mb-1" />
              <p className="mt-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                <strong>Emerald Haya</strong> was conceived with a solitary ambition: to elevate contemporary modest clothing and apparel to the pinnacle of elegance and luxury tailoring.
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                We shun mass factory shortcuts. We source exclusively authentic high-grade Japanese crepe, fine Italian silk organza, and ultra-filament matte fabrics. Our pattern masters cut each piece with an intentional A-line sweep that drapes with majestic fluidity.
              </p>

              <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-4 sm:gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#042918]">100%</span>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mt-1">Grade-A Fine Weave</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5">High filament, wrinkle-proof & breathable</p>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#042918]">48h</span>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mt-1">Concierge Delivery</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Fast express white-glove courier</p>
                </div>
              </div>

              <div className="mt-6 sm:mt-8">
                <button
                  onClick={() => navigateTo('about')}
                  className="px-6 sm:px-8 py-3 bg-[#111111] hover:bg-[#042918] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors self-start cursor-pointer"
                >
                  Discover The Atelier Story →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 Coming Soon Collection Exclusive VIP Preview Section */}
      <section className="py-14 sm:py-20 bg-gradient-to-r from-[#0A0A0A] via-[#121212] to-[#08160E] text-[#FBF9F5] relative overflow-hidden border-y border-[#DFB76C]/40">
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/80 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 border border-[#DFB76C]/60 text-[#DFB76C] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-3">
            <Crown className="w-3.5 h-3.5" />
            <span>Coming Soon · Autumn/Winter Haute Couture Preview</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-bold leading-snug break-words">
            The Imperial Sovereign Robes & Silk Capes
          </h2>
          <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3 mb-2" />
          <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed max-w-2xl mx-auto">
            An exclusive preview of limited-edition masterpieces crafted from Grade-AAA raw silk, 24K bullion needlework, and crystal brooches. VIP private clients receive 48-hour early priority access.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              onClick={() => navigateTo('coming-soon')}
              className="px-8 py-3.5 bg-[#DFB76C] hover:bg-[#b8952b] text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-xl hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <span>Explore VIP Coming Soon Preview</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. New Arrivals & Trending Edits */}
      <section className="py-16 sm:py-24 bg-white border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[#DFB76C] text-xs font-bold tracking-[0.25em] uppercase">
              Runway & Atelier Releases
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042918] mt-2 break-words">
              New Arrivals
            </h2>
            <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Best Sellers */}
      <section className="py-16 sm:py-24 bg-[#FBF9F5] border-y border-[#042918]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[#DFB76C] text-xs font-bold tracking-[0.25em] uppercase">
              Treasured Classics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042918] mt-2 break-words">
              Atelier Best Sellers
            </h2>
            <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials */}
      <CustomerReviews />

      {/* 10. Google Form Custom Consultation Section (Admin Editable URL) */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-[#DFB76C] text-xs font-bold tracking-[0.25em] uppercase">
            Bespoke Atelier Request
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-[#042918] mt-2 whitespace-normal sm:whitespace-nowrap">
            Custom Sizing & Haute Couture Consultation
          </h2>
          <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3 mb-2" />
          <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-xl mx-auto leading-relaxed">
            Need a custom length, special evening embellishment, or private VIP fitting? Fill out our bespoke consultation form below or reach our master tailors on WhatsApp.
          </p>

          <div className="mt-8 border border-[#DFB76C]/30 rounded-lg p-6 sm:p-8 bg-[#FBF9F5] shadow-sm overflow-hidden">
            {settings.googleFormUrl && !settings.googleFormUrl.includes('_Example') ? (
              <div className="w-full flex flex-col items-center">
                <iframe
                  src={settings.googleFormUrl}
                  width="100%"
                  height="450"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  title="Emerald Haya Custom Consultation"
                  className="rounded bg-white shadow-xs"
                >
                  Loading consultation form...
                </iframe>
                <span className="text-[10px] text-neutral-400 mt-2">
                  Powered by Emerald Haya Client Services (Admin configurable via /admin)
                </span>
              </div>
            ) : (
              <div className="py-6 sm:py-8 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#042918] flex items-center justify-center text-[#DFB76C] mb-4 border border-[#DFB76C]/40 shadow-sm">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[#042918] font-medium">
                  Direct Atelier Consultation & VIP Fitting
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-md leading-relaxed">
                  Our Dubai & Karachi master tailors offer customized sleeve sizing, bespoke garment lengths, and private bridal party alterations.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${(settings.whatsappNumber || '+92 316 217618').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                      'Hello Emerald Haya Atelier, I would like to inquire about a custom bespoke abaya consultation & size fitting.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#042918] hover:bg-[#063A22] text-[#F5E5BE] text-xs font-semibold tracking-wider uppercase rounded-sm border border-[#DFB76C] transition-all flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <span>Connect on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 text-[#DFB76C]" />
                  </a>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="px-6 py-3 bg-white hover:bg-neutral-50 text-[#042918] text-xs font-semibold tracking-wider uppercase rounded-sm border border-neutral-300 transition-colors shadow-xs cursor-pointer"
                  >
                    View Studio Details
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 11. Instagram Feed */}
      <InstagramFeed />
    </div>
  );
};
