import React from 'react';
import { useStore } from '../context/StoreContext';
import { Gift, Sparkles, Heart, Package, ArrowRight } from 'lucide-react';
import { ProductCard } from './ProductCard';

export const GiftingSection: React.FC = () => {
  const { products, setActiveFilterCategory } = useStore();

  const giftProducts = products.filter(p => p.category === 'gifting' || p.badges.includes('BESTSELLER')).slice(0, 3);

  const handleShopGifts = () => {
    setActiveFilterCategory('gifting');
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card */}
        <div className="bg-[#1A1615] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden mb-12 shadow-xl">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#E93B81] opacity-30 blur-3xl pointer-events-none"></div>
          
          <div className="max-w-2xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FAF8F5] text-xs font-bold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5 text-[#E93B81]" />
              <span>GIFTING & HAMPERS</span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight leading-[1]">
              SEND SOMETHING <span className="text-[#E93B81] font-editorial italic font-normal">SWEET.</span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Curated luxury celebration boxes packed with mini cakes, handwritten letterpress notes, 
              dried pastel florals, and vintage spiral candles. Unboxing guaranteed to end up on stories.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={handleShopGifts}
                className="px-6 py-3.5 bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center gap-2"
              >
                <span>Shop Gift Boxes</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Gift Hampers Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {giftProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

      </div>
    </section>
  );
};
