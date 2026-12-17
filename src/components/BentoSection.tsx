import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Mail } from 'lucide-react';
import { formatPrice } from '../data/currencies';

export const BentoSection: React.FC = () => {
  const {
    products,
    currency,
    setIsCustomBuilderOpen,
    setActiveFilterCategory,
    setSelectedProductForModal,
    openEnquiryModal,
  } = useStore();

  const bentoProducts = products.filter((p) => p.isBento || p.category === 'bento');
  const [selectedPresetMessage, setSelectedPresetMessage] = useState('happy birthday!');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const presetMessages = [
    'happy birthday!',
    'certified lover',
    '25 & thriving',
    'celebrate today',
    'made with love',
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Feature Copy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E93B81]">
              Korean Bento Collection
            </p>

            <div className="space-y-3">
              <h2
                className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight leading-[1.02]"
                style={{ textWrap: 'balance' }}
              >
                Mini 350g cakes with custom hand-piped notes.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg">
                Portioned for 1 to 2 guests and boxed in eco-friendly sugarcane packaging with wooden cutlery. Ideal for desk surprises, intimate dinners, and custom insider quotes.
              </p>
            </div>

            {/* Message Preview Selector */}
            <div className="bg-white rounded-2xl p-5 border border-[#EAE4DC] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7A7269]">
                Preview a piped message:
              </p>
              <div className="flex flex-wrap gap-2">
                {presetMessages.map((msg) => (
                  <button
                    key={msg}
                    type="button"
                    onClick={() => setSelectedPresetMessage(msg)}
                    className={`px-3 py-2 min-h-[38px] rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      selectedPresetMessage === msg
                        ? 'bg-[#1A1615] text-white'
                        : 'bg-[#FAF8F5] text-neutral-700 hover:border-[#1A1615] border border-[#EAE4DC]'
                    }`}
                  >
                    "{msg}"
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveFilterCategory('bento');
                  document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 min-h-[46px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>View Bento Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsCustomBuilderOpen(true)}
                className="px-6 py-3.5 min-h-[46px] bg-white hover:border-[#1A1615] text-[#1A1615] border border-[#EAE4DC] rounded-full font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Design Custom Bento
              </button>
            </div>
          </div>

          {/* Right Bento Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {bentoProducts.slice(0, 2).map((bento) => (
              <article
                key={bento.id}
                onClick={() => setSelectedProductForModal(bento)}
                className="bg-white rounded-3xl p-4 border border-[#EAE4DC] hover:border-neutral-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between group cursor-pointer"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F1ECE4] mb-4">
                  {!brokenImages[bento.id] ? (
                    <img
                      src={bento.image}
                      alt={`${bento.name} Korean bento cake`}
                      width={720}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      onError={() => setBrokenImages((prev) => ({ ...prev, [bento.id]: true }))}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center bg-gradient-to-br from-[#F4EDE4] to-[#E8DDD0]">
                      <span className="font-display font-bold text-sm text-[#1A1615]">
                        {bento.name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium text-[#7A7269]">
                    Bento 350g · 100% Eggless
                  </p>
                  <h3 className="font-display font-bold text-base text-[#1A1615] group-hover:text-[#E93B81] transition-colors leading-snug">
                    {bento.name}
                  </h3>
                  <p className="text-xs text-neutral-600 line-clamp-2">{bento.tagline}</p>
                  <p className="text-xs text-[#E93B81] font-medium pt-1">
                    Preview: "{selectedPresetMessage}"
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F3EFE9] flex items-center justify-between gap-2">
                  <span className="font-bold text-base text-[#1A1615] tabular-nums">
                    {formatPrice(bento.priceINR, currency)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEnquiryModal({
                        itemName: bento.name,
                        size: bento.defaultSize,
                        flavour: bento.defaultFlavour,
                        customMessage: selectedPresetMessage,
                        estimatedPrice: formatPrice(bento.priceINR, currency),
                      });
                    }}
                    className="px-3.5 py-2 min-h-[40px] bg-[#FAF8F5] hover:bg-[#1A1615] text-[#1A1615] hover:text-white border border-[#EAE4DC] rounded-full text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Enquire</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
