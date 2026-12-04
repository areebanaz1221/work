import React from 'react';
import { Star, ShieldCheck, Quote } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CustomerReviews: React.FC = () => {
  const { reviews } = useStore();

  const approvedReviews = reviews.filter((r) => r.isApproved).slice(0, 3);

  return (
    <section className="py-16 sm:py-24 bg-[#FAF9F6] border-y border-[#042918]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Centered & Bold (Single Line) */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <span className="text-[#DFB76C] text-xs font-bold tracking-[0.25em] uppercase">
            Client Testimonials
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-[#042918] mt-2 whitespace-normal sm:whitespace-nowrap">
            Praised by Discerning Women Worldwide
          </h2>
          <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3" />
          <div className="flex items-center justify-center gap-1.5 mt-4 text-[#DFB76C]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#DFB76C]" />
            ))}
            <span className="text-xs text-neutral-600 font-medium ml-2 font-mono">
              4.9/5 Average Rating (1,480+ Orders)
            </span>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {approvedReviews.map((rev) => (
            <div
              key={rev.id}
              className="relative p-8 bg-white border border-[#DFB76C]/30 rounded-sm shadow-xs flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-[#042918]/20 mb-4" />
                <div className="flex text-[#DFB76C] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-[#DFB76C]' : 'text-neutral-200'}`}
                    />
                  ))}
                </div>
                <p className="text-neutral-700 text-sm leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-bold text-[#111111]">{rev.customerName}</h4>
                  {rev.customerCity && (
                    <span className="text-xs text-neutral-400">{rev.customerCity}</span>
                  )}
                </div>
                {rev.isVerified && (
                  <div className="flex items-center gap-1 text-[11px] text-emerald-800 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#042918]" />
                    <span>Verified Buyer</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
