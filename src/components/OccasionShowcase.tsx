import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OccasionType } from '../types';
import { ArrowUpRight } from 'lucide-react';
import biscoffCaramelImg from '../assets/images/biscoff-lotus-caramel-cake.webp';
import loverHeartImg from '../assets/images/certified-lover-girl-heart-cake.webp';
import bentoPastelImg from '../assets/images/pastel-korean-bento-cake.webp';
import celebrationPearlImg from '../assets/images/pearl-celebration-lambeth-cake.webp';
import fudgeBrownieImg from '../assets/images/sea-salt-fudge-brownie-stack.webp';

interface OccasionCardData {
  id: OccasionType;
  title: string;
  tagline: string;
  image: string;
}

const OCCASIONS: OccasionCardData[] = [
  {
    id: 'birthday',
    title: 'Birthday',
    tagline: 'Statement tiered & bento drops',
    image: biscoffCaramelImg,
  },
  {
    id: 'anniversary',
    title: 'Anniversary',
    tagline: 'Heart Lambeth & berry chantilly',
    image: loverHeartImg,
  },
  {
    id: 'friendship',
    title: 'Friendship',
    tagline: 'Mini 350g custom message bentos',
    image: bentoPastelImg,
  },
  {
    id: 'graduation',
    title: 'Milestones',
    tagline: 'Showstopper party sizes',
    image: celebrationPearlImg,
  },
  {
    id: 'just-because',
    title: 'Everyday Treats',
    tagline: 'Rich chocolate & brownie boxes',
    image: fudgeBrownieImg,
  },
];

export const OccasionShowcase: React.FC = () => {
  const { setActiveFilterOccasion, setActiveFilterCategory, setActiveFilterMood } =
    useStore();
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const handleOccasionClick = (occ: OccasionType) => {
    setActiveFilterOccasion(occ);
    setActiveFilterMood(null);
    setActiveFilterCategory('all');
    document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="occasions-section"
      className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EAE4DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Clean Section Header */}
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E93B81]">
            Curated Collections
          </p>
          <h2
            className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight leading-[1.04]"
            style={{ textWrap: 'balance' }}
          >
            Browse by Occasion
          </h2>
          <p className="text-sm sm:text-base text-neutral-600">
            Tap an occasion to filter our catalogue for the ideal cake size and flavour profile.
          </p>
        </div>

        {/* Occasions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {OCCASIONS.map((occ) => (
            <button
              key={occ.id}
              type="button"
              onClick={() => handleOccasionClick(occ.id)}
              className="group relative h-72 sm:h-80 rounded-3xl overflow-hidden border border-[#EAE4DC] bg-[#1A1615] hover:border-neutral-400 transition-all duration-300 cursor-pointer text-left"
            >
              {!broken[occ.id] ? (
                <img
                  src={occ.image}
                  alt={`${occ.title} cake collection by Crumb Club`}
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  onError={() => setBroken((prev) => ({ ...prev, [occ.id]: true }))}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#2B221F] to-[#1A1615]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#E93B81] transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display font-bold text-xl text-white">
                  {occ.title}
                </h3>
                <p className="text-xs text-neutral-300 mt-0.5">{occ.tagline}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
