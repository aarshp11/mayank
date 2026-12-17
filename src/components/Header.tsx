import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  User, 
  MapPin, 
  Sparkles, 
  Truck, 
  Settings, 
  X, 
  ArrowRight,
  ChevronDown,
  Clock
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SUPPORTED_COUNTRIES, formatPrice } from '../data/currencies';
import { CurrencyCode } from '../types';

export const Header: React.FC = () => {
  const { 
    cart, 
    wishlist, 
    currency, 
    setCurrency, 
    selectedCountry, 
    setSelectedCountry,
    setIsCartOpen,
    setIsCustomBuilderOpen,
    setIsTrackingOpen,
    setIsBirthdayModalOpen,
    searchQuery,
    setSearchQuery,
    setActiveFilterCategory,
    setActiveFilterMood,
    setActiveFilterOccasion,
    setIsNotFound,
    navigateToHome
  } = useStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLocationMenuOpen, setIsLocationMenuOpen] = useState(false);
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => {
    const addonsTotal = (item.selectedAddons || []).reduce((sum, a) => sum + a.priceINR, 0);
    return acc + (item.unitPriceINR + addonsTotal) * item.quantity;
  }, 0);

  const trendingSearches = [
    'Birthday',
    'Cherry Bomb',
    'Chocolate',
    'Bento',
    'Biscoff',
    'Anniversary',
    'Custom Cake',
    'Gluten-Free'
  ];

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincodeInput.trim()) return;
    const isExpress = selectedCountry.expressPincodes.some(p => pincodeInput.includes(p));
    if (isExpress) {
      setPincodeStatus('⚡️ 2-Hour Express Delivery Available in your zone!');
    } else {
      setPincodeStatus('✨ Next-day guaranteed temperature-controlled delivery available.');
    }
  };

  const handleNavCategory = (cat: string) => {
    setIsNotFound(false);
    setActiveFilterCategory(cat);
    setActiveFilterMood(null);
    setActiveFilterOccasion(null);
    setTimeout(() => {
      const el = document.getElementById('shop-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleNavSection = (sectionId: string) => {
    setIsNotFound(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE4DC] transition-all">
      {/* Top Ticker Bar (hidden on narrow mobile to keep sticky header compact) */}
      <div className="hidden sm:block bg-[#1A1615] text-[#FAF8F5] text-xs font-medium py-1.5 px-4 overflow-hidden border-b border-black">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs tracking-wider uppercase truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-[#E93B81] animate-pulse shrink-0"></span>
            <span className="truncate">DROP 04 LIVE: CHERRY BOMB RESTOCKED</span>
            <span className="hidden md:inline text-neutral-500">•</span>
            <span className="hidden md:inline text-neutral-300">FREE RETRO TWISTED CANDLES ON ORDERS OVER {formatPrice(1000, currency)}</span>
          </div>
          
          <div className="flex items-center gap-3 text-xs shrink-0">
            <button 
              onClick={() => setIsTrackingOpen(true)}
              className="flex items-center gap-1 text-neutral-300 hover:text-white transition-colors cursor-pointer py-0.5"
            >
              <Clock className="w-3 h-3 text-[#E93B81]" />
              <span className="hidden sm:inline">Track Order</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-20 gap-2">
          
          {/* Left Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold tracking-wide">
            <button 
              onClick={() => handleNavCategory('all')} 
              className="hover:text-[#E93B81] transition-colors uppercase tracking-wider text-xs cursor-pointer"
            >
              Shop All
            </button>
            <button 
              onClick={() => handleNavCategory('bestsellers')} 
              className="hover:text-[#E93B81] transition-colors uppercase tracking-wider text-xs cursor-pointer"
            >
              Bestsellers
            </button>
            <button 
              onClick={() => handleNavCategory('bento')} 
              className="hover:text-[#E93B81] transition-colors uppercase tracking-wider text-xs cursor-pointer flex items-center gap-1"
            >
              Bento Cakes
              <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#E93B81] text-white rounded-full">HOT</span>
            </button>
            <button 
              onClick={() => handleNavSection('occasions-section')} 
              className="hover:text-[#E93B81] transition-colors uppercase tracking-wider text-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              Occasions
            </button>
            <button 
              onClick={() => handleNavSection('blog-section')} 
              className="hover:text-[#E93B81] transition-colors uppercase tracking-wider text-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              Journal
            </button>
            <button 
              onClick={() => {
                setIsNotFound(false);
                setIsCustomBuilderOpen(true);
              }} 
              className="hover:text-[#E93B81] transition-colors uppercase tracking-wider text-xs cursor-pointer font-bold text-[#D92B6B] flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Design Studio
            </button>
          </nav>

          {/* Center Brand Identity */}
          <div className="flex flex-col items-center justify-center text-center min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateToHome();
              }}
              className="group flex flex-col items-center"
            >
              <span className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.03em] uppercase text-[#1A1615] group-hover:text-[#E93B81] transition-colors whitespace-nowrap">
                CRUMB CLUB
              </span>
              <span className="hidden sm:block font-editorial italic text-xs text-[#7A7269] -mt-1 tracking-wider">
                main-character cakes
              </span>
            </a>
          </div>

          {/* Right Action Suite */}
          <div className="flex items-center gap-1 sm:gap-4 shrink-0">
            
            {/* Country & Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLocationMenuOpen(!isLocationMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-2 min-h-[40px] rounded-full border border-[#E0D8CE] bg-white/70 hover:bg-white text-xs font-semibold text-[#3C3633] transition-all cursor-pointer"
                title="Change Country & Currency"
                aria-label="Change delivery country and currency"
              >
                <span>{selectedCountry.flag}</span>
                <span className="hidden sm:inline">{currency}</span>
                <ChevronDown className="w-3 h-3 text-neutral-500" />
              </button>

              {isLocationMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-xl border border-[#EAE4DC] p-4 z-50 animate-in fade-in zoom-in-95">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-neutral-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Global Storefront</span>
                    <button 
                      onClick={() => setIsLocationMenuOpen(false)}
                      className="text-neutral-400 hover:text-neutral-800"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-neutral-600 mb-2 font-medium">Select delivery country & currency:</p>
                  <div className="space-y-1 mb-4">
                    {SUPPORTED_COUNTRIES.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setSelectedCountry(c);
                          setIsLocationMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer ${
                          selectedCountry.code === c.code ? 'bg-[#FAF2F5] text-[#E93B81] font-bold' : 'hover:bg-neutral-50 text-neutral-700'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-base">{c.flag}</span>
                          <span>{c.name}</span>
                        </span>
                        <span className="text-[11px] font-mono font-semibold px-2 py-0.5 bg-neutral-100 rounded text-neutral-600">
                          {c.currency}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Postal code quick verification */}
                  <form onSubmit={handlePincodeCheck} className="pt-2 border-t border-neutral-100">
                    <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                      Check delivery for {selectedCountry.name}:
                    </label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        placeholder={`e.g. ${selectedCountry.samplePincode}`}
                        value={pincodeInput}
                        onChange={(e) => setPincodeInput(e.target.value)}
                        className="flex-1 px-3 py-2 text-base sm:text-xs rounded-lg border border-neutral-200 focus:outline-none focus:border-[#E93B81]"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-[#1A1615] text-white rounded-lg text-xs font-bold hover:bg-[#E93B81] transition-colors"
                      >
                        Check
                      </button>
                    </div>
                    {pincodeStatus && (
                      <p className="mt-2 text-[11px] font-medium text-[#D92B6B] leading-tight">
                        {pincodeStatus}
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-neutral-700 hover:text-[#E93B81] hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
              title="Search Cakes & Desserts"
              aria-label="Search cakes and desserts"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => handleNavCategory('wishlist')}
              className="relative p-2.5 min-w-[40px] min-h-[40px] text-neutral-700 hover:text-[#E93B81] hover:bg-neutral-100 rounded-full transition-colors cursor-pointer hidden sm:flex items-center justify-center"
              title="Sweet List (Wishlist)"
              aria-label="View saved cakes wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#E93B81] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Reminders / Account Icon */}
            <button
              onClick={() => setIsBirthdayModalOpen(true)}
              className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-neutral-700 hover:text-[#E93B81] hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
              title="Birthday Reminders"
              aria-label="Manage birthday reminders"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping cart"
              className="flex items-center gap-1.5 pl-3 pr-3.5 py-2 min-h-[40px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full font-bold text-xs tracking-wider transition-all duration-200 shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">{cartCount}</span>
              {cartSubtotal > 0 && (
                <span className="hidden md:inline font-mono font-medium pl-1 border-l border-white/30">
                  {formatPrice(cartSubtotal, currency)}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Sub-bar for Mobile navigation */}
      <nav aria-label="Mobile quick navigation" className="lg:hidden flex items-center gap-4 overflow-x-auto px-4 py-1 border-t border-[#EAE4DC] no-scrollbar text-xs font-semibold whitespace-nowrap bg-white/60">
        <button onClick={() => handleNavCategory('all')} className="hover:text-[#E93B81] py-1.5 min-h-[36px]">All Cakes</button>
        <button onClick={() => handleNavCategory('bestsellers')} className="hover:text-[#E93B81] py-1.5 min-h-[36px]">Bestsellers</button>
        <button onClick={() => handleNavCategory('bento')} className="hover:text-[#E93B81] text-[#E93B81] py-1.5 min-h-[36px]">Bento</button>
        <button onClick={() => { setIsNotFound(false); setIsCustomBuilderOpen(true); }} className="hover:text-[#E93B81] font-bold text-[#E93B81] py-1.5 min-h-[36px]">Custom Studio</button>
        <button onClick={() => handleNavSection('occasions-section')} className="hover:text-[#E93B81] py-1.5 min-h-[36px]">Occasions</button>
        <button onClick={() => handleNavSection('blog-section')} className="hover:text-[#E93B81] py-1.5 min-h-[36px]">Journal</button>
        <button onClick={() => setIsTrackingOpen(true)} className="hover:text-[#E93B81] py-1.5 min-h-[36px]">Track Order</button>
      </nav>

      {/* Search Overlay Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in">
          <div className="bg-[#FAF8F5] w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-[#EAE4DC] animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search flavour, bento, chocolate, occasion..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent text-base font-semibold text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                />
              </div>
              <button 
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 rounded-full hover:bg-neutral-200 text-neutral-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Trending Suggestions */}
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Trending Searches</p>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      setIsNotFound(false);
                      setIsSearchOpen(false);
                      setTimeout(() => {
                        const el = document.getElementById('shop-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 60);
                    }}
                    className="px-3 py-1.5 rounded-full bg-white hover:bg-[#E93B81] hover:text-white border border-neutral-200 text-xs font-medium text-neutral-700 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {searchQuery && (
              <div className="mt-6 pt-4 border-t border-neutral-200 flex justify-end">
                <button
                  onClick={() => {
                    setIsNotFound(false);
                    setIsSearchOpen(false);
                    setTimeout(() => {
                      const el = document.getElementById('shop-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 60);
                  }}
                  className="px-5 py-2 bg-[#1A1615] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#E93B81] transition-colors"
                >
                  View Results
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
