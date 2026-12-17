import React, { useState } from 'react';
import lambethPipingImg from '../assets/images/why-choose-crumb-club-lambeth-piping.webp';
import brownieStackImg from '../assets/images/sea-salt-fudge-brownie-stack.webp';

export const BrandStory: React.FC = () => {
  const [broken, setBroken] = useState<{ left?: boolean; right?: boolean }>({});

  return (
    <section
      id="about-section"
      className="py-16 sm:py-24 bg-[#1A1615] text-[#FAF8F5] border-b border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E93B81]">
              Our Craft Philosophy
            </p>

            <h2
              className="font-display font-black text-3xl sm:text-5xl tracking-[-0.02em] leading-[1.02] text-white"
              style={{ textWrap: 'balance' }}
            >
              Zero fondant. Real butter.{' '}
              <span className="font-editorial italic font-normal text-[#E93B81]">
                Every single slice.
              </span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-neutral-300 font-normal leading-relaxed">
              <p>
                Crumb Club started to replace stiff, sugar-paste fondant cakes and dry grocery sponge with fresh patisserie architecture designed to be eaten down to the final forkful.
              </p>
              <p>
                Every creation in this catalogue is 100% eggless, baked in small batches within 48 hours of service, and finished exclusively with cultured dairy butter, Valrhona single-origin chocolate, and hand-piped Lambeth detailing.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10 text-xs text-neutral-300">
              <div>
                <p className="font-bold text-white text-sm">Pure Ingredients</p>
                <p className="text-neutral-400 mt-0.5">
                  Cultured dairy butter, real berry compote, zero palm shortening
                </p>
              </div>
              <div>
                <p className="font-bold text-white text-sm">48-Hour Freshness</p>
                <p className="text-neutral-400 mt-0.5">
                  Baked to order and transported in temperature-controlled vans
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Image Duo */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden aspect-[4/5] border border-white/10 shadow-xl bg-neutral-900">
                {!broken.left ? (
                  <img
                    src={lambethPipingImg}
                    alt="Pastry chef hand-piping intricate Lambeth buttercream on a small-batch Crumb Club cake"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    onError={() => setBroken((prev) => ({ ...prev, left: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center bg-neutral-800 text-xs text-neutral-300">
                    Hand-piped Lambeth Detail
                  </div>
                )}
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-center">
                <span className="font-mono font-bold text-xl text-[#E93B81] block tabular-nums">
                  48 Hours
                </span>
                <span className="text-[11px] text-neutral-400">
                  Oven to celebration table
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-6 sm:pt-8">
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-center">
                <span className="font-mono font-bold text-xl text-white block tabular-nums">
                  0% Fondant
                </span>
                <span className="text-[11px] text-neutral-400">
                  Real buttercream &amp; ganache
                </span>
              </div>
              <div className="rounded-3xl overflow-hidden aspect-[4/5] border border-white/10 shadow-xl bg-neutral-900">
                {!broken.right ? (
                  <img
                    src={brownieStackImg}
                    alt="Rich Belgian dark chocolate fudge brownies dusted with flaky sea salt by Crumb Club"
                    width={720}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    onError={() => setBroken((prev) => ({ ...prev, right: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center bg-neutral-800 text-xs text-neutral-300">
                    Single-Origin Belgian Cacao
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
