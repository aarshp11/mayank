import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const {
    wishlist,
    setIsCustomBuilderOpen,
    setActiveFilterCategory,
    setActiveFilterMood,
    setActiveFilterOccasion,
    setIsNotFound,
    navigateToHome,
    openEnquiryModal,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavCategory = (cat: string) => {
    setMobileMenuOpen(false);
    setIsNotFound(false);
    setActiveFilterCategory(cat);
    setActiveFilterMood(null);
    setActiveFilterOccasion(null);
    setTimeout(() => {
      document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleNavSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    setIsNotFound(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleOpenStudio = () => {
    setMobileMenuOpen(false);
    setIsNotFound(false);
    setIsCustomBuilderOpen(true);
  };

  const handleOpenEnquiry = () => {
    setMobileMenuOpen(false);
    openEnquiryModal();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            navigateToHome();
          }}
          className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.03em] uppercase text-[#1A1615] hover:text-[#E93B81] transition-colors whitespace-nowrap shrink-0"
        >
          CRUMB CLUB
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#574F49]"
        >
          <button
            type="button"
            onClick={() => handleNavCategory('all')}
            className="hover:text-[#1A1615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('bento')}
            className="hover:text-[#1A1615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Bento Cakes
          </button>
          <button
            type="button"
            onClick={() => handleNavSection('occasions-section')}
            className="hover:text-[#1A1615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Occasions
          </button>
          <button
            type="button"
            onClick={handleOpenStudio}
            className="hover:text-[#1A1615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Custom Studio
          </button>
          <button
            type="button"
            onClick={() => handleNavSection('blog-section')}
            className="hover:text-[#1A1615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Journal
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleOpenEnquiry}
            className="px-4 sm:px-5 py-2.5 min-h-[40px] sm:min-h-[42px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
            className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#1A1615] hover:border-[#1A1615] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Slide-Down Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#EAE4DC] bg-[#FAF8F5] px-4 py-4 space-y-1 shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleNavCategory('all')}
            className="w-full text-left px-3 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-[#1A1615] hover:bg-white transition-colors cursor-pointer"
          >
            Full Cake Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('bento')}
            className="w-full text-left px-3 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-[#1A1615] hover:bg-white transition-colors cursor-pointer"
          >
            Korean Bento Cakes
          </button>
          <button
            type="button"
            onClick={() => handleNavSection('occasions-section')}
            className="w-full text-left px-3 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-[#1A1615] hover:bg-white transition-colors cursor-pointer"
          >
            By Occasion
          </button>
          <button
            type="button"
            onClick={handleOpenStudio}
            className="w-full text-left px-3 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-[#E93B81] hover:bg-white transition-colors cursor-pointer"
          >
            Custom Cake Studio
          </button>
          <button
            type="button"
            onClick={() => handleNavSection('blog-section')}
            className="w-full text-left px-3 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-[#1A1615] hover:bg-white transition-colors cursor-pointer"
          >
            The Crumb Journal
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('wishlist')}
            className="w-full text-left px-3 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-[#1A1615] hover:bg-white transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>Saved Cakes</span>
            {wishlist.length > 0 && (
              <span className="text-xs font-mono text-[#7A7269]">{wishlist.length}</span>
            )}
          </button>
        </nav>
      )}
    </header>
  );
};
