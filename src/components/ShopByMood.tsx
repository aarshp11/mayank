import React from 'react';
import { useStore } from '../context/StoreContext';
import { MoodType } from '../types';

interface MoodOption {
  id: MoodType;
  label: string;
  emoji: string;
  colorBg: string;
  colorBorder: string;
  tagline: string;
}

const MOODS: MoodOption[] = [
  {
    id: 'romantic',
    label: 'Feeling Romantic',
    emoji: '🍒',
    colorBg: 'hover:bg-[#FFF0F3]',
    colorBorder: 'border-rose-200',
    tagline: 'Strawberry chantilly & vintage piping',
  },
  {
    id: 'dark-dramatic',
    label: 'Dark & Dramatic',
    emoji: '🖤',
    colorBg: 'hover:bg-neutral-900 hover:text-white',
    colorBorder: 'border-neutral-800',
    tagline: 'Obsidian black cocoa & blackberry',
  },
  {
    id: 'cute-af',
    label: 'Cute AF',
    emoji: '🎀',
    colorBg: 'hover:bg-[#FFF5F7]',
    colorBorder: 'border-pink-200',
    tagline: 'Korean bento & buttercream bows',
  },
  {
    id: 'main-character',
    label: 'Main Character',
    emoji: '💙',
    colorBg: 'hover:bg-[#EFF6FF]',
    colorBorder: 'border-blue-200',
    tagline: 'Mirror disco balls & edible glitter',
  },
  {
    id: 'chocolate-obsessed',
    label: 'Chocolate Obsessed',
    emoji: '🍫',
    colorBg: 'hover:bg-[#FDF2E9]',
    colorBorder: 'border-amber-200',
    tagline: 'Valrhona fudge & molten ganache',
  },
  {
    id: 'soft-girl',
    label: 'Soft Girl',
    emoji: '🌸',
    colorBg: 'hover:bg-[#FAF5FF]',
    colorBorder: 'border-purple-200',
    tagline: 'Featherlight chiffon & rosewater',
  },
  {
    id: 'party-mode',
    label: 'Party Mode',
    emoji: '🔥',
    colorBg: 'hover:bg-[#FFFBEB]',
    colorBorder: 'border-amber-300',
    tagline: 'Sparklers, shots & loud celebrations',
  },
];

export const ShopByMood: React.FC = () => {
  const { activeFilterMood, setActiveFilterMood, setActiveFilterCategory, setActiveFilterOccasion } = useStore();

  const handleSelectMood = (moodId: MoodType) => {
    if (activeFilterMood === moodId) {
      setActiveFilterMood(null);
    } else {
      setActiveFilterMood(moodId);
      setActiveFilterCategory('all');
      setActiveFilterOccasion(null);
    }
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF0F4] text-[#E93B81] text-xs font-bold uppercase tracking-wider mb-2">
              <span>GEN-Z DISCOVERY</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#1A1615] tracking-tight uppercase">
              SHOP BY MOOD
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-1">
              Choose your emotional frequency. We will handle the sugar.
            </p>
          </div>

          {activeFilterMood && (
            <button
              onClick={() => setActiveFilterMood(null)}
              className="text-xs font-bold text-[#E93B81] hover:underline self-start md:self-auto cursor-pointer"
            >
              Clear mood filter (Showing all)
            </button>
          )}
        </div>

        {/* Mood Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {MOODS.map((mood) => {
            const isSelected = activeFilterMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => handleSelectMood(mood.id)}
                className={`group flex flex-col items-center text-center p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1615] text-white border-[#1A1615] shadow-lg scale-105'
                    : 'bg-white text-neutral-800 border-[#EAE4DC] hover:border-[#1A1615] hover:shadow-md'
                }`}
              >
                <span className="text-3xl mb-2 transform group-hover:scale-125 transition-transform duration-200">
                  {mood.emoji}
                </span>
                <span className="font-bold text-xs sm:text-sm tracking-tight mb-1">
                  {mood.label}
                </span>
                <span className={`text-[10px] line-clamp-2 leading-tight ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                  {mood.tagline}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
