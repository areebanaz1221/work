import React from 'react';
import { Sparkles, Globe, ShieldCheck, Scissors, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const OfferSection: React.FC = () => {
  const { settings } = useStore();

  const offers = [
    {
      icon: Sparkles,
      title: '20% Privilege Discount',
      description: 'Use client privilege code EMERALD20 at boutique checkout.',
      highlight: 'Exclusive Welcome'
    },
    {
      icon: Globe,
      title: 'Worldwide Express Courier',
      description: `Complimentary white-glove delivery on qualifying boutique orders.`,
      highlight: 'Global Delivery'
    },
    {
      icon: MessageCircle,
      title: 'Direct WhatsApp Concierge',
      description: 'Instant sizing verification, real fabric videos & bespoke styling.',
      highlight: 'Dedicated Stylist'
    },
    {
      icon: ShieldCheck,
      title: 'Haute Couture Textiles',
      description: '100% genuine Grade-A Japanese Crepe, Italian Silk & Fine Weaves.',
      highlight: 'Certified Quality'
    },
    {
      icon: Scissors,
      title: 'Bespoke Atelier Tailoring',
      description: 'Custom sleeve adjustments and hem lengths made to your measurements.',
      highlight: 'Perfect Fit'
    }
  ];

  return (
    <section className="bg-[#FBF9F5] text-[#0E1210] py-12 px-4 sm:px-6 lg:px-8 border-y border-[#DFB76C]/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {offers.map((offer, idx) => {
            const Icon = offer.icon;
            return (
              <div 
                key={idx}
                className="flex flex-col items-center text-center p-5 rounded-lg bg-white border border-neutral-200/90 hover:border-[#DFB76C] hover:-translate-y-1 transition-all duration-300 shadow-xs hover:shadow-xl group"
              >
                <div className="p-3 rounded-full bg-[#042918] text-[#DFB76C] mb-3.5 shadow-sm border border-[#DFB76C]/30 group-hover:scale-110 group-hover:bg-[#063A22] transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#DFB76C] font-bold mb-1">
                  {offer.highlight}
                </span>
                <h4 className="font-serif text-base font-bold text-[#042918] mb-1.5 transition-colors">
                  {offer.title}
                </h4>
                <p className="text-xs text-neutral-600 leading-relaxed font-light">
                  {offer.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
