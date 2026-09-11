import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { Flame, ArrowRight } from 'lucide-react';

export const TrendingDrops: React.FC = () => {
  const { products, setActiveFilterCategory } = useStore();

  // Filter trending / viral products
  const hotProducts = products.filter(p => 
    p.badges.includes('VIRAL') || p.badges.includes('NEW') || p.badges.includes('LIMITED DROP')
  ).slice(0, 4);

  const handleViewAll = () => {
    setActiveFilterCategory('new-drops');
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF0F4] text-[#E93B81] text-xs font-black uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5" />
              <span>FRESH FROM THE LAB</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight uppercase">
              WHAT'S HOT
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-1">
              The cakes flooding your FYP right now. Baked fresh every morning in limited drops.
            </p>
          </div>

          <button
            onClick={handleViewAll}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1A1615] hover:text-[#E93B81] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Explore All Drops</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
