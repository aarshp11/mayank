import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { Sparkles, X, ChevronRight, Home } from 'lucide-react';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Cakes' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'new-drops', label: 'New Drops' },
  { id: 'bento', label: 'Bento Cakes' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'celebration', label: 'Celebration' },
  { id: 'brownies', label: 'Brownies' },
  { id: 'gifting', label: 'Gift Boxes' },
  { id: 'wishlist', label: 'Saved' },
];

export const CatalogSection: React.FC = () => {
  const {
    products,
    wishlist,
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
      if (!product.badges.includes('NEW') && !product.badges.includes('LIMITED DROP') && product.category !== 'new-drops') return false;
    } else if (activeFilterCategory === 'bento') {
      if (!product.isBento && product.category !== 'bento') return false;
    } else if (activeFilterCategory === 'birthday') {
      if (!product.occasions.includes('birthday') && product.category !== 'birthday') return false;
    } else if (activeFilterCategory === 'limited-drop') {
      if (!product.isLimitedDrop) return false;
    } else if (activeFilterCategory !== 'all') {
      if (product.category !== activeFilterCategory) return false;
    }

    if (activeFilterMood && !product.moods.includes(activeFilterMood as any)) {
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
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#7A7269] font-medium overflow-x-auto whitespace-nowrap">
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1 hover:text-[#1A1615] cursor-pointer py-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#1A1615] font-semibold capitalize">
            {activeFilterOccasion
              ? `${activeFilterOccasion.replace('-', ' ')} Cakes`
              : activeFilterMood
              ? `${activeFilterMood.replace('-', ' ')} Mood`
              : activeCategoryLabel}
          </span>
        </nav>

        {/* Section Heading & Custom Studio Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E93B81]">
              Fresh Daily Menu
            </p>
            <h2
              id="catalog-heading"
              className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight uppercase"
              style={{ textWrap: 'balance' }}
            >
              SHOP EGGLESS CAKES &amp; BENTO BOXES
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Every cake is baked within 48 hours of delivery with pure dairy butter, Valrhona chocolate, and zero fondant.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCustomBuilderOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer self-start md:self-auto shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Build Custom Cake</span>
          </button>
        </div>

        {/* Category Filter Tabs (44px+ Mobile Touch Targets, Horizontal Scrollable on Mobile) */}
        <div
          role="tablist"
          aria-label="Filter cakes by category"
          className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar"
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
                className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1A1615] text-white shadow-sm'
                    : 'bg-white border border-[#EAE4DC] text-neutral-700 hover:border-[#1A1615]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Active Filter Pills Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 bg-white rounded-2xl border border-[#EAE4DC] text-xs">
            <div className="flex flex-wrap items-center gap-2 text-neutral-600">
              <span className="font-semibold text-[#1A1615]">
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'creation' : 'creations'}
              </span>
              {activeFilterMood && (
                <span>· Mood: <strong className="text-[#E93B81] capitalize">{activeFilterMood.replace('-', ' ')}</strong></span>
              )}
              {activeFilterOccasion && (
                <span>· Occasion: <strong className="text-[#E93B81] capitalize">{activeFilterOccasion.replace('-', ' ')}</strong></span>
              )}
              {searchQuery.trim() && (
                <span>· Search: <strong className="text-[#E93B81]">"{searchQuery}"</strong></span>
              )}
            </div>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 font-bold text-[#E93B81] hover:underline cursor-pointer min-h-[36px]"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#EAE4DC] p-10 text-center space-y-4">
            <p className="font-display font-bold text-xl text-[#1A1615]">
              No cakes matched those exact filters
            </p>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              Try clearing your filters or design your exact dream flavor, color palette, and piped message in our Custom Cake Studio.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-6 py-3 min-h-[44px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Show All Cakes
              </button>
              <button
                type="button"
                onClick={() => setIsCustomBuilderOpen(true)}
                className="px-6 py-3 min-h-[44px] border border-[#EAE4DC] hover:border-[#1A1615] rounded-full text-xs font-extrabold uppercase tracking-wider text-[#1A1615] cursor-pointer"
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
