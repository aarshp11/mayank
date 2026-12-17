import React from 'react';
import { useStore } from '../context/StoreContext';
import { OccasionType } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface OccasionCardData {
  id: OccasionType;
  title: string;
  tagline: string;
  image: string;
  badge: string;
}

const OCCASIONS: OccasionCardData[] = [
  {
    id: 'birthday',
    title: 'BIRTHDAY',
    tagline: 'Another year. Another cake.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?q=78&w=600&h=720&auto=format&fit=crop&fm=webp',
    badge: 'MOST POPULAR',
  },
  {
    id: 'anniversary',
    title: 'ANNIVERSARY',
    tagline: 'Still obsessed.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=78&w=600&h=720&auto=format&fit=crop&fm=webp',
    badge: 'ROMANCE',
  },
  {
    id: 'friendship',
    title: 'FRIENDSHIP',
    tagline: 'For your favourite idiots.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=78&w=600&h=720&auto=format&fit=crop&fm=webp',
    badge: 'MEME & BENTO',
  },
  {
    id: 'graduation',
    title: 'GRADUATION',
    tagline: 'You actually did it.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=78&w=600&h=720&auto=format&fit=crop&fm=webp',
    badge: 'CELEBRATION',
  },
  {
    id: 'just-because',
    title: 'JUST BECAUSE',
    tagline: 'No occasion needed.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=78&w=600&h=720&auto=format&fit=crop&fm=webp',
    badge: 'SOLO TREAT',
  },
];

export const OccasionShowcase: React.FC = () => {
  const { setActiveFilterOccasion, setActiveFilterCategory, setActiveFilterMood } = useStore();

  const handleOccasionClick = (occ: OccasionType) => {
    setActiveFilterOccasion(occ);
    setActiveFilterMood(null);
    setActiveFilterCategory('all');
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="occasions-section" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <span className="px-3 py-1 rounded-full bg-neutral-200 text-neutral-800 text-xs font-black uppercase tracking-wider">
            Curated Celebrations
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight uppercase mt-2">
            SHOP BY OCCASION
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-1">
            Because generic birthday sheet cakes belong in 2004.
          </p>
        </div>

        {/* Occasions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {OCCASIONS.map((occ) => (
            <div
              key={occ.id}
              onClick={() => handleOccasionClick(occ.id)}
              className="group relative h-80 rounded-3xl overflow-hidden border border-[#EAE4DC] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Background Image with Dark Vignette */}
              <img
                src={occ.image}
                alt={`${occ.title.toLowerCase()} celebration cake by Crumb Club`}
                width={600}
                height={720}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>

              {/* Badge Top Left */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-[#1A1615] text-[10px] font-black uppercase tracking-wider rounded-full shadow-sm">
                  {occ.badge}
                </span>
              </div>

              {/* Arrow Icon Top Right */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#E93B81] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              {/* Bottom Copy */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display font-black text-xl text-white tracking-wide uppercase">
                  {occ.title}
                </h3>
                <p className="font-editorial italic text-sm text-neutral-200 mt-0.5">
                  "{occ.tagline}"
                </p>
                <div className="mt-2 text-[11px] font-bold text-[#E93B81] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore cakes →
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
