import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, ArrowRight, Heart, Gift } from 'lucide-react';
import { formatPrice } from '../data/currencies';

export const BentoSection: React.FC = () => {
  const { products, currency, addToCart, setIsCustomBuilderOpen, setActiveFilterCategory } = useStore();

  const bentoProducts = products.filter(p => p.isBento || p.category === 'bento');
  const [selectedPresetMessage, setSelectedPresetMessage] = useState('happy birthday loser');

  const presetMessages = [
    'happy birthday loser',
    'certified lover girl',
    '25 and thriving 💅',
    'emotional baggage inside',
    'slay queen',
  ];

  const handleQuickAddBento = (bento: typeof bentoProducts[0]) => {
    addToCart({
      productId: bento.id,
      name: bento.name,
      image: bento.image,
      size: bento.defaultSize,
      flavour: bento.defaultFlavour,
      message: selectedPresetMessage,
      quantity: 1,
      unitPriceINR: bento.priceINR,
      selectedAddons: [],
    });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FFF5F7] border-y border-[#F7D8E3] relative overflow-hidden">
      {/* Decorative Pastel Background Blobs */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FFD1DC] opacity-50 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#E0E7FF] opacity-50 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid Header & Feature Highlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Feature Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#E93B81] text-xs font-black uppercase tracking-wider shadow-sm border border-[#F7D8E3]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE VIRAL KOREAN SENSATION</span>
            </div>

            <div className="space-y-2">
              <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-[#1A1615] tracking-tight uppercase leading-[0.95]">
                SMALL CAKE.<br />
                <span className="text-[#E93B81]">BIG ENERGY.</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg">
                Mini 350g individual cakes served in eco-friendly sugarcane bento boxes with wooden cutlery and a neon spark candle. 
                Perfect for inside jokes, solo celebrations, and gifting your favourite people.
              </p>
            </div>

            {/* Interactive Message Customizer Preview */}
            <div className="bg-white rounded-2xl p-5 border border-[#F7D8E3] shadow-sm space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Choose a viral piped message:
              </p>
              <div className="flex flex-wrap gap-2">
                {presetMessages.map((msg) => (
                  <button
                    key={msg}
                    onClick={() => setSelectedPresetMessage(msg)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      selectedPresetMessage === msg
                        ? 'bg-[#1A1615] text-white shadow-sm'
                        : 'bg-[#FAF8F5] text-neutral-700 hover:bg-[#FAF0F4] border border-neutral-200'
                    }`}
                  >
                    "{msg}"
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-neutral-500 italic">
                *Or type any custom message in our 3D Cake Studio!
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  setActiveFilterCategory('bento');
                  const el = document.getElementById('shop-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center gap-2"
              >
                <span>Shop Bento Cakes</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsCustomBuilderOpen(true)}
                className="px-6 py-3.5 bg-white hover:bg-neutral-50 text-[#1A1615] border border-neutral-300 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Custom Bento Builder
              </button>
            </div>
          </div>

          {/* Right Bento Showcase Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bentoProducts.slice(0, 2).map((bento) => (
              <div
                key={bento.id}
                className="bg-white rounded-3xl p-4 border border-[#F7D8E3] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 mb-4">
                  <img
                    src={bento.image}
                    alt={`${bento.name} Korean bento cake`}
                    width={720}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-[#E93B81] text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                    BENTO 350G
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-base text-[#1A1615] leading-snug">
                    {bento.name}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                    {bento.tagline}
                  </p>
                  <div className="mt-2 text-xs font-mono font-bold text-neutral-400">
                    Message: <span className="text-[#E93B81]">"{selectedPresetMessage}"</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <span className="font-extrabold text-base text-[#1A1615] tabular-nums">
                    {formatPrice(bento.priceINR, currency)}
                  </span>
                  <button
                    onClick={() => handleQuickAddBento(bento)}
                    className="px-4 py-2.5 min-h-[44px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
