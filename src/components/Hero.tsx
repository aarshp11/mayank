import React from 'react';
import { ArrowRight, Sparkles, Flame, ShieldCheck, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Hero: React.FC = () => {
  const { setIsCustomBuilderOpen, setActiveFilterCategory } = useStore();

  const handleShopClick = () => {
    setActiveFilterCategory('all');
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-[#1A1615] text-[#FAF8F5]">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-[#E93B81] blur-[120px]"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#3B82F6] blur-[140px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-24 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]">
              <span className="w-2 h-2 rounded-full bg-[#E93B81] animate-ping"></span>
              <span>DROP 04 IS LIVE • VIRAL Y2K CAKES</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display font-black text-3xl sm:text-6xl xl:text-7xl tracking-[-0.04em] uppercase leading-[0.98] text-white" style={{ textWrap: 'balance' }}>
                CAKE, BUT MAKE IT A <span className="text-[#E93B81] italic font-editorial font-normal">MOMENT.</span>
              </h1>
              <p className="text-base sm:text-xl text-neutral-300 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                100% eggless artisan birthday cakes, Korean bento boxes, and custom Lambeth designs delivered chilled.
                Zero dry sponge. Zero fondant.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <button
                onClick={handleShopClick}
                className="w-full sm:w-auto px-8 py-4 min-h-[48px] bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-full font-extrabold text-sm uppercase tracking-wider transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-[#E93B81]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Shop The Cakes</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsCustomBuilderOpen(true)}
                className="w-full sm:w-auto px-8 py-4 min-h-[48px] bg-white/10 hover:bg-white hover:text-[#1A1615] text-white border border-white/25 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-200 backdrop-blur-sm flex items-center justify-center gap-2 cursor-pointer group"
              >
                <Sparkles className="w-4 h-4 text-[#E93B81] group-hover:text-[#1A1615]" />
                <span>Design Your Cake</span>
              </button>
            </div>

            {/* Micro Social Proof Badges */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="font-bold text-white">4.9/5</span>
                <span>(3,800+ viral reviews)</span>
              </div>
              <div className="hidden sm:inline">•</div>
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#E93B81]" />
                <span>Over 45,000 cakes delivered</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-white/20 bg-neutral-900 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=78&w=900&h=900&auto=format&fit=crop&fm=webp"
                  alt="Cherry Bomb 70% Valrhona dark chocolate cake with Luxardo cherry glaze by Crumb Club"
                  width={900}
                  height={900}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-[300px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                {/* Floating Tags */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#E93B81] text-white text-[11px] font-black uppercase tracking-wider rounded-full shadow-md">
                    VIRAL BESTSELLER
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md rounded-full px-3 py-1 border border-white/20 text-[11px] font-bold text-white">
                  Drop 04 Restock
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-5 sm:bottom-6 left-5 sm:left-6 right-5 sm:right-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">Iconic Signature</p>
                      <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">Cherry Bomb</h2>
                      <p className="text-xs text-neutral-300">Valrhona dark chocolate · Luxardo cherry mirror glaze</p>
                    </div>
                    <button
                      onClick={handleShopClick}
                      className="px-4 py-2.5 min-h-[44px] bg-white text-[#1A1615] rounded-full text-xs font-black uppercase hover:bg-[#E93B81] hover:text-white transition-colors cursor-pointer shrink-0"
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating Social Proof Pill */}
              <div className="absolute -bottom-5 -left-4 sm:-left-8 bg-white/95 backdrop-blur-md text-[#1A1615] p-3.5 rounded-2xl shadow-xl border border-neutral-200 hidden sm:flex items-center gap-3 animate-bounce duration-1000">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-200 border-2 border-[#E93B81]">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=75&w=120&h=120&auto=format&fit=crop&fm=webp"
                    alt="Verified Crumb Club customer Aria Thorne"
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold">@ariathorne</span>
                    <span className="text-[10px] text-[#E93B81] font-extrabold">VERIFIED</span>
                  </div>
                  <p className="text-xs font-medium text-neutral-600">"The cake ate and left no crumbs 🍒"</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Streetwear Lifestyle Brand Pillars Ribbon */}
      <div className="border-t border-b border-white/10 bg-black/40 backdrop-blur-sm py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="text-base">🍰</span>
              <span className="text-xs font-bold tracking-wider uppercase text-neutral-300">Handcrafted Fresh Daily</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-base">❄️</span>
              <span className="text-xs font-bold tracking-wider uppercase text-neutral-300">Chilled 2-Hr Delivery</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-base">✨</span>
              <span className="text-xs font-bold tracking-wider uppercase text-neutral-300">100% Eggless Options</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-base">🎨</span>
              <span className="text-xs font-bold tracking-wider uppercase text-neutral-300">Bespoke Aesthetic Piping</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
