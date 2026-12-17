import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { useStore, CONTACT_EMAIL } from '../context/StoreContext';
import cherryBombHeroImg from '../assets/images/cherry-bomb-dark-chocolate-cake.webp';

export const Hero: React.FC = () => {
  const { setIsCustomBuilderOpen, setActiveFilterCategory, products, setSelectedProductForModal } =
    useStore();
  const [imgError, setImgError] = useState(false);

  const signatureCake = products[0];

  const handleBrowseCatalogue = () => {
    setActiveFilterCategory('all');
    document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#1A1615] text-[#FAF8F5] border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Editorial Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E93B81]">
              100% Eggless Patisserie Catalogue · Zero Fondant
            </p>

            <div className="space-y-4">
              <h1
                className="font-display font-black text-3xl sm:text-5xl xl:text-6xl tracking-[-0.03em] leading-[1.02] text-white"
                style={{ textWrap: 'balance' }}
              >
                Artisan cakes, crafted for{' '}
                <span className="font-editorial italic font-normal text-[#E93B81]">
                  meaningful tables.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Browse our complete collection of 100% eggless celebration cakes, Korean bento boxes, and Lambeth buttercream designs. Enquire directly for bespoke dates and flavour notes.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={handleBrowseCatalogue}
                className="px-7 py-3.5 min-h-[48px] bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsCustomBuilderOpen(true)}
                className="px-7 py-3.5 min-h-[48px] bg-white/10 hover:bg-white hover:text-[#1A1615] text-white border border-white/25 rounded-full font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Custom Cake Studio</span>
              </button>
            </div>

            {/* Clean Unboxed Metadata & Direct Contact */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-neutral-400">
              <span>
                <strong className="text-white tabular-nums">4.9 / 5</strong> community rating
              </span>
              <span aria-hidden="true">·</span>
              <span>Freshly baked within 48 hours</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-[#E93B81] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Right Hero Featured Showcase */}
          <div className="lg:col-span-5">
            <div
              onClick={() => signatureCake && setSelectedProductForModal(signatureCake)}
              className="relative rounded-3xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl group cursor-pointer max-w-md mx-auto lg:max-w-none"
            >
              {!imgError ? (
                <img
                  src={cherryBombHeroImg}
                  alt="Cherry Bomb 70% Valrhona dark chocolate cake with Luxardo cherry glaze by Crumb Club"
                  width={720}
                  height={720}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  className="w-full h-[300px] sm:h-[440px] object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              ) : (
                <div className="w-full h-[300px] sm:h-[440px] bg-gradient-to-br from-[#2B1F1D] to-[#1A1615] flex items-center justify-center p-6 text-center">
                  <span className="font-editorial italic text-2xl text-neutral-300">
                    Cherry Bomb · Crumb Club Signature
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-neutral-300 uppercase tracking-wider">
                    Signature Edition
                  </p>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white truncate">
                    Cherry Bomb
                  </h2>
                  <p className="text-xs text-neutral-300 truncate">
                    Valrhona dark chocolate · Luxardo cherry glaze
                  </p>
                </div>
                <span className="px-4 py-2.5 min-h-[40px] bg-white text-[#1A1615] group-hover:bg-[#E93B81] group-hover:text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0 inline-flex items-center">
                  Inspect
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
