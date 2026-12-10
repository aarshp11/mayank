import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Instagram, Globe, Sparkles, Check, ArrowRight, Heart } from 'lucide-react';
import { SUPPORTED_COUNTRIES, CURRENCIES } from '../data/currencies';

export const Footer: React.FC = () => {
  const { 
    selectedCountry, 
    setSelectedCountry, 
    currency, 
    setCurrency, 
    setActiveFilterCategory, 
    setIsCustomBuilderOpen,
    setIsBirthdayModalOpen 
  } = useStore();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setIsSubscribed(true);
    }
  };

  const handleNavClick = (category: string) => {
    if (category === 'custom') {
      setIsCustomBuilderOpen(true);
      return;
    }
    setActiveFilterCategory(category as any);
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1615] text-[#FAF8F5] pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Newsletter & Brand Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800 items-center">
          <div className="lg:col-span-6 space-y-3">
            <span className="font-editorial italic text-[#E93B81] text-lg block">
              The sweet society
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight leading-none text-white">
              NEVER MISS A LIMITED DROP.
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
              Be the first to unlock secret weekend menu drops, seasonal dessert boxes, and exclusive 15% birthday codes.
            </p>
          </div>

          <div className="lg:col-span-6">
            {isSubscribed ? (
              <div className="p-4 bg-[#FAF0F4]/10 rounded-2xl border border-[#E93B81]/40 flex items-center gap-3 text-white">
                <div className="w-8 h-8 rounded-full bg-[#E93B81] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs">You're on the VIP Guest List!</p>
                  <p className="text-[11px] text-neutral-400">Check your inbox for code SWEETDROP15.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your personal email"
                  className="flex-1 px-4 py-3 rounded-full bg-neutral-900 border border-neutral-700 text-xs font-semibold text-white focus:outline-none focus:border-[#E93B81]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-full text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex-shrink-0 flex items-center gap-1.5"
                >
                  <span>Join Club</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          
          {/* Col 1: Shop */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              SHOP PATISSERIE
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <button onClick={() => handleNavClick('all')} className="hover:text-white transition-colors cursor-pointer">
                  All Cake Creations
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('bento')} className="hover:text-white transition-colors cursor-pointer">
                  Viral Bento Cakes
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('custom')} className="hover:text-white transition-colors text-[#E93B81] font-bold cursor-pointer">
                  ✨ Custom Cake Studio
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('limited-drop')} className="hover:text-white transition-colors cursor-pointer">
                  Midnight Limited Drops
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('gifting')} className="hover:text-white transition-colors cursor-pointer">
                  Gift Boxes & Hampers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Occasions */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              OCCASIONS
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <button onClick={() => handleNavClick('birthday')} className="hover:text-white transition-colors cursor-pointer">
                  Birthday Drops
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('all')} className="hover:text-white transition-colors cursor-pointer">
                  Anniversaries & Romance
                </button>
              </li>
              <li>
                <button onClick={() => setIsBirthdayModalOpen(true)} className="hover:text-[#E93B81] transition-colors cursor-pointer">
                  🎂 Birthday Reminders Tool
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('all')} className="hover:text-white transition-colors cursor-pointer">
                  Friendship & Meme Cakes
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('all')} className="hover:text-white transition-colors cursor-pointer">
                  Weddings & Multi-Tiers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Experience */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              EXPERIENCE
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <button
                  onClick={() => {
                    const el = document.getElementById('blog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  The Crumb Journal (Blog)
                </button>
              </li>
              <li><span className="hover:text-white cursor-pointer">Cake Care & Temperature Guide</span></li>
              <li><span className="hover:text-white cursor-pointer">Chilled Van Delivery Zones</span></li>
              <li><span className="hover:text-white cursor-pointer">Allergens & 100% Eggless Menu</span></li>
              <li><span className="hover:text-white cursor-pointer">Customer Photo Dumps</span></li>
            </ul>
          </div>

          {/* Col 4: Global Hub */}
          <div className="space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              GLOBAL HUBS
            </h4>
            <p className="text-neutral-400">
              Current kitchen: <strong>{selectedCountry.cities.slice(0, 3).join(', ')}</strong>
            </p>
            <div className="pt-2">
              <label className="text-[10px] uppercase font-bold text-neutral-500 block mb-1">
                Active Region:
              </label>
              <select
                value={selectedCountry.code}
                onChange={(e) => {
                  const country = SUPPORTED_COUNTRIES.find(c => c.code === e.target.value);
                  if (country) {
                    setSelectedCountry(country);
                    setCurrency(CURRENCIES[country.currency]);
                  }
                }}
                className="w-full bg-neutral-900 border border-neutral-700 text-white rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#E93B81]"
              >
                {SUPPORTED_COUNTRIES.map(c => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name} ({c.currency})
                  </option>
                ))}
              </select>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Brand Statement */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-black text-white text-base tracking-tighter">
              CRUMB CLUB
            </span>
            <span>•</span>
            <span className="font-editorial italic text-neutral-400 text-sm">
              "Cakes made for your main-character moments."
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} Crumb Club Global D2C Inc.</span>
            <div className="flex gap-4">
              <span className="hover:text-white cursor-pointer">Privacy</span>
              <span className="hover:text-white cursor-pointer">Terms</span>
              <span className="hover:text-white cursor-pointer">Safety</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
