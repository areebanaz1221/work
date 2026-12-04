import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DUBAI_IMAGE } from '../services/seedData';

export const CategoryGrid: React.FC = () => {
  const { activeCategories, setSelectedCategoryFilter, navigateTo } = useStore();

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategoryFilter(categoryName);
    navigateTo('shop');
  };

  if (activeCategories.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Centered & Bold */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#DFB76C] text-xs font-bold tracking-[0.25em] uppercase">
            Curated Designer Edits
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#042918] mt-2">
            Explore Collections & Apparel
          </h2>
          <div className="w-16 h-0.5 bg-[#DFB76C] mx-auto mt-3" />
        </div>

        {/* Categories Grid - STRICTLY ONLY CATEGORIES WITH PRODUCTS */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {activeCategories.slice(0, 8).map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategorySelect(cat.name)}
              className="group relative aspect-[4/5] rounded-md overflow-hidden bg-neutral-950 cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 border border-neutral-200/80 hover:border-[#DFB76C] hover:-translate-y-1"
            >
              {/* Category Image */}
              <img
                src={cat.image || DUBAI_IMAGE}
                alt={cat.name}
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-108 opacity-90 group-hover:opacity-100"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = DUBAI_IMAGE;
                }}
              />

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300" />

              {/* Category Details at Bottom */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end text-white z-10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-[1px] bg-[#DFB76C]" />
                  <span className="text-[10px] uppercase tracking-widest text-[#DFB76C] font-semibold">
                    {cat.productCount} Designs
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-2xl font-normal text-white mt-0.5 group-hover:text-[#F5E5BE] transition-colors duration-300">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-neutral-300 mt-1 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {cat.description}
                </p>
              </div>

              {/* Top-Right Arrow badge with smooth glassmorphism */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:border-[#DFB76C] group-hover:text-[#DFB76C] transition-all duration-300 shadow-md">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
