import React from 'react';
import { useStore, CONTACT_EMAIL } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { Search, X, ChevronRight, Home } from 'lucide-react';
import { CURRENCIES } from '../data/currencies';
import { CurrencyCode, MoodType } from '../types';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Cakes' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'new-drops', label: 'New Editions' },
  { id: 'bento', label: 'Bento Cakes' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'celebration', label: 'Celebration' },
  { id: 'brownies', label: 'Brownies' },
  { id: 'gifting', label: 'Gift Boxes' },
  { id: 'wishlist', label: 'Saved' },
];

const MOOD_FILTERS: { id: MoodType; label: string }[] = [
  { id: 'romantic', label: 'Romantic' },
  { id: 'dark-dramatic', label: 'Dark Chocolate' },
  { id: 'cute-af', label: 'Pastel & Bento' },
  { id: 'main-character', label: 'Statement' },
  { id: 'soft-girl', label: 'Light & Chiffon' },
];

export const CatalogSection: React.FC = () => {
  const {
    products,
    wishlist,
    currency,
    setCurrency,
    searchQuery,
    setSearchQuery,
    activeFilterMood,
    setActiveFilterMood,
    activeFilterOccasion,
    setActiveFilterOccasion,
    activeFilterCategory,
    setActiveFilterCategory,
    setIsCustomBuilderOpen,
  } = useStore();

  const filteredProducts = products.filter((product) => {
    if (activeFilterCategory === 'wishlist') {
      if (!wishlist.includes(product.id)) return false;
    } else if (activeFilterCategory === 'bestsellers') {
      if (!product.badges.includes('BESTSELLER') && product.category !== 'bestsellers') return false;
    } else if (activeFilterCategory === 'new-drops') {
      if (
        !product.badges.includes('NEW') &&
        !product.badges.includes('LIMITED DROP') &&
        product.category !== 'new-drops'
      )
        return false;
    } else if (activeFilterCategory === 'bento') {
      if (!product.isBento && product.category !== 'bento') return false;
    } else if (activeFilterCategory === 'birthday') {
      if (!product.occasions.includes('birthday') && product.category !== 'birthday') return false;
    } else if (activeFilterCategory !== 'all') {
      if (product.category !== activeFilterCategory) return false;
    }

    if (activeFilterMood && !product.moods.includes(activeFilterMood as MoodType)) {
      return false;
    }

    if (activeFilterOccasion && !product.occasions.includes(activeFilterOccasion as any)) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const haystack = `${product.name} ${product.tagline} ${product.description} ${product.flavours.join(' ')} ${product.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  const hasActiveFilters =
    activeFilterCategory !== 'all' ||
    Boolean(activeFilterMood) ||
    Boolean(activeFilterOccasion) ||
    Boolean(searchQuery.trim());

  const clearAllFilters = () => {
    setActiveFilterCategory('all');
    setActiveFilterMood(null);
    setActiveFilterOccasion(null);
    setSearchQuery('');
  };

  const activeCategoryLabel =
    CATEGORY_TABS.find((t) => t.id === activeFilterCategory)?.label ||
    activeFilterCategory.replace('-', ' ');

  return (
    <section
      id="shop-section"
      aria-labelledby="catalog-heading"
      className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#EAE4DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#7A7269] font-medium overflow-x-auto whitespace-nowrap"
        >
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1 hover:text-[#1A1615] cursor-pointer py-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Catalogue</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#1A1615] font-semibold capitalize">
            {activeFilterOccasion
              ? `${activeFilterOccasion.replace('-', ' ')} Cakes`
              : activeFilterMood
              ? `${activeFilterMood.replace('-', ' ')} Style`
              : activeCategoryLabel}
          </span>
        </nav>

        {/* Heading + Search & Currency Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E93B81]">
              Fresh Daily Catalogue
            </p>
            <h2
              id="catalog-heading"
              className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              100% Eggless Cakes &amp; Bento Boxes
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Select any cake to inspect flavours, ingredients, and sizing, or email{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#1A1615] underline underline-offset-4 hover:text-[#E93B81]"
              >
                {CONTACT_EMAIL}
              </a>{' '}
              to book a date.
            </p>
          </div>

          {/* Search & Currency Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#7A7269] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes or flavours..."
                aria-label="Search cake catalogue"
                className="w-full pl-10 pr-9 py-2.5 min-h-[44px] rounded-full border border-[#EAE4DC] bg-white text-base sm:text-sm text-[#1A1615] placeholder:text-[#7A7269] focus:outline-none focus:border-[#1A1615]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-neutral-400 hover:text-neutral-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <select
              aria-label="Display currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="px-4 py-2.5 min-h-[44px] rounded-full border border-[#EAE4DC] bg-white text-base sm:text-xs font-bold text-[#1A1615] focus:outline-none focus:border-[#1A1615] cursor-pointer"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Tabs + Subtle Flavour Profile Strip */}
        <div className="space-y-3">
          <div
            role="tablist"
            aria-label="Filter cakes by category"
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeFilterCategory === tab.id;
              const label =
                tab.id === 'wishlist' && wishlist.length > 0
                  ? `${tab.label} (${wishlist.length})`
                  : tab.label;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilterCategory(tab.id);
                    setActiveFilterMood(null);
                    setActiveFilterOccasion(null);
                  }}
                  className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1615] text-white'
                      : 'bg-white border border-[#EAE4DC] text-neutral-700 hover:border-[#1A1615]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar text-xs">
            <span className="text-[#7A7269] font-medium whitespace-nowrap shrink-0">
              Style:
            </span>
            {MOOD_FILTERS.map((mood) => {
              const isSelected = activeFilterMood === mood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() =>
                    setActiveFilterMood(isSelected ? null : mood.id)
                  }
                  className={`py-1.5 px-3 min-h-[36px] rounded-lg font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#FAF0F4] text-[#E93B81] font-semibold'
                      : 'text-[#574F49] hover:text-[#1A1615] hover:bg-white/80'
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Summary Row */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 bg-white rounded-2xl border border-[#EAE4DC] text-xs">
            <div className="flex flex-wrap items-center gap-2 text-neutral-600">
              <span className="font-semibold text-[#1A1615] tabular-nums">
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'cake' : 'cakes'}
              </span>
              {activeFilterMood && (
                <span>
                  · Style:{' '}
                  <strong className="text-[#E93B81] capitalize">
                    {activeFilterMood.replace('-', ' ')}
                  </strong>
                </span>
              )}
              {activeFilterOccasion && (
                <span>
                  · Occasion:{' '}
                  <strong className="text-[#E93B81] capitalize">
                    {activeFilterOccasion.replace('-', ' ')}
                  </strong>
                </span>
              )}
              {searchQuery.trim() && (
                <span>
                  · Query: <strong className="text-[#E93B81]">"{searchQuery}"</strong>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 font-semibold text-[#E93B81] hover:underline cursor-pointer min-h-[36px]"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          </div>
        )}

        {/* 3-Column Clean Catalogue Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#EAE4DC] p-10 text-center space-y-4">
            <p className="font-display font-bold text-xl text-[#1A1615]">
              No cakes matched your current selection
            </p>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              Clear your filters to browse the full catalogue, or design your own combination in our Custom Cake Studio.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-6 py-3 min-h-[44px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Show All Cakes
              </button>
              <button
                type="button"
                onClick={() => setIsCustomBuilderOpen(true)}
                className="px-6 py-3 min-h-[44px] border border-[#EAE4DC] hover:border-[#1A1615] rounded-full text-xs font-bold uppercase tracking-wider text-[#1A1615] cursor-pointer"
              >
                Open Custom Studio
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
