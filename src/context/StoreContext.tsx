import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CurrencyCode,
  CustomCakeConfig,
} from '../types';
import { INITIAL_PRODUCTS } from '../data/products';
import { SUPPORTED_COUNTRIES, DeliveryCountry } from '../data/currencies';
import { BLOG_ARTICLES } from '../data/blogArticles';
import {
  DEFAULT_SEO,
  CATEGORY_SEO,
  applyPageSEO,
  buildProductSEO,
  buildArticleSEO,
} from '../utils/seo';

export const CONTACT_EMAIL = 'aarshpt2@gmail.com';

export interface EnquiryPrefill {
  subject?: string;
  itemName?: string;
  size?: string;
  flavour?: string;
  customMessage?: string;
  estimatedPrice?: string;
  notes?: string;
  customConfig?: CustomCakeConfig;
}

interface StoreContextType {
  products: Product[];
  currency: CurrencyCode;
  selectedCountry: DeliveryCountry;
  wishlist: string[];

  // Modals & Drawers
  isEnquiryModalOpen: boolean;
  enquiryPrefill: EnquiryPrefill | null;
  isCustomBuilderOpen: boolean;
  selectedProductForModal: Product | null;
  activeArticleSlug: string | null;
  isNotFound: boolean;
  searchQuery: string;
  activeFilterMood: string | null;
  activeFilterOccasion: string | null;
  activeFilterCategory: string;

  // Actions
  setCurrency: (currency: CurrencyCode) => void;
  setSelectedCountry: (country: DeliveryCountry) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // UI controls
  openEnquiryModal: (prefill?: EnquiryPrefill | null) => void;
  closeEnquiryModal: () => void;
  setIsCustomBuilderOpen: (open: boolean) => void;
  setSelectedProductForModal: (product: Product | null) => void;
  setActiveArticleSlug: (slug: string | null) => void;
  setIsNotFound: (notFound: boolean) => void;
  navigateToHome: () => void;
  setSearchQuery: (query: string) => void;
  setActiveFilterMood: (mood: string | null) => void;
  setActiveFilterOccasion: (occasion: string | null) => void;
  setActiveFilterCategory: (category: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);

  const [selectedCountry, setSelectedCountryState] = useState<DeliveryCountry>(() => {
    return SUPPORTED_COUNTRIES[0];
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>('INR');

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('crumb_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI state
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);
  const [isCustomBuilderOpen, setIsCustomBuilderOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilterMood, setActiveFilterMood] = useState<string | null>(null);
  const [activeFilterOccasion, setActiveFilterOccasion] = useState<string | null>(null);
  const [activeFilterCategory, setActiveFilterCategory] = useState<string>('all');

  const openEnquiryModal = (prefill: EnquiryPrefill | null = null) => {
    setEnquiryPrefill(prefill);
    setIsEnquiryModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setIsEnquiryModalOpen(false);
  };

  const navigateToHome = () => {
    setIsNotFound(false);
    setSelectedProductForModal(null);
    setActiveArticleSlug(null);
    setIsCustomBuilderOpen(false);
    setIsEnquiryModalOpen(false);
    setActiveFilterMood(null);
    setActiveFilterOccasion(null);
    setActiveFilterCategory('all');
    applyPageSEO(DEFAULT_SEO);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync clean SEO URLs on initial load & browser back/forward
  useEffect(() => {
    const syncFromPath = () => {
      const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
      if (path === '/') {
        setIsNotFound(false);
        setActiveArticleSlug(null);
        setSelectedProductForModal(null);
        return;
      }
      if (path.startsWith('/journal/')) {
        const slug = path.replace('/journal/', '');
        const found = BLOG_ARTICLES.find((a) => a.slug === slug);
        if (found) {
          setIsNotFound(false);
          setActiveArticleSlug(found.slug);
          setSelectedProductForModal(null);
          setIsCustomBuilderOpen(false);
          return;
        }
        setIsNotFound(true);
        return;
      }
      if (path === '/journal') {
        setIsNotFound(false);
        setActiveArticleSlug(null);
        setTimeout(() => document.getElementById('blog-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
        return;
      }
      if (path === '/occasions') {
        setIsNotFound(false);
        setTimeout(() => document.getElementById('occasions-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
        return;
      }
      if (path.startsWith('/cakes/')) {
        const slug = path.replace('/cakes/', '');
        const found = products.find((p) => p.slug === slug);
        if (found) {
          setIsNotFound(false);
          setSelectedProductForModal(found);
          setActiveArticleSlug(null);
          return;
        }
        setIsNotFound(true);
        return;
      }
      if (path === '/custom-cake-studio') {
        setIsNotFound(false);
        setIsCustomBuilderOpen(true);
        return;
      }
      if (path === '/bento-cakes') {
        setIsNotFound(false);
        setActiveFilterCategory('bento');
        return;
      }
      if (path === '/bestsellers') {
        setIsNotFound(false);
        setActiveFilterCategory('bestsellers');
        return;
      }
      if (path === '/new-drops') {
        setIsNotFound(false);
        setActiveFilterCategory('new-drops');
        return;
      }
      if (path === '/birthday-cakes') {
        setIsNotFound(false);
        setActiveFilterCategory('birthday');
        return;
      }
      if (path === '/celebration-cakes') {
        setIsNotFound(false);
        setActiveFilterCategory('celebration');
        return;
      }
      if (path === '/fudge-brownies') {
        setIsNotFound(false);
        setActiveFilterCategory('brownies');
        return;
      }
      if (path === '/cake-gift-boxes') {
        setIsNotFound(false);
        setActiveFilterCategory('gifting');
        return;
      }
      if (path === '/cakes') {
        setIsNotFound(false);
        setActiveFilterCategory('all');
        return;
      }
      setIsNotFound(true);
    };

    syncFromPath();
    window.addEventListener('popstate', syncFromPath);
    return () => window.removeEventListener('popstate', syncFromPath);
  }, [products]);

  // Update <title>, <meta description>, self-referencing canonical, OG tags, and JSON-LD dynamically
  useEffect(() => {
    if (isNotFound) {
      applyPageSEO(
        {
          title: 'Page Not Found (404) | Crumb Club',
          description:
            'The page you requested could not be found. Browse our 100% eggless cake catalogue, Korean bento boxes, and custom cake studio.',
          path: window.location.pathname || '/404',
          robots: 'noindex, follow',
        },
        false
      );
      return;
    }
    if (selectedProductForModal) {
      applyPageSEO(buildProductSEO(selectedProductForModal));
      return;
    }
    if (activeArticleSlug) {
      const article = BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug);
      if (article) {
        applyPageSEO(buildArticleSEO(article));
        return;
      }
    }
    if (isCustomBuilderOpen) {
      applyPageSEO({
        title: 'Custom Cake Design Studio | Crumb Club',
        description:
          'Design your bespoke 100% eggless cake and send a direct studio enquiry to aarshpt2@gmail.com.',
        path: '/custom-cake-studio',
      });
      return;
    }
    if (activeFilterCategory !== 'all' && CATEGORY_SEO[activeFilterCategory]) {
      applyPageSEO(CATEGORY_SEO[activeFilterCategory]);
      return;
    }
    const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    if (currentPath === '/occasions') {
      applyPageSEO({
        title: 'Cake Catalogue by Occasion | Crumb Club',
        description:
          'Explore 100% eggless cakes for birthdays, anniversaries, friendships, graduations, and everyday celebrations.',
        path: '/occasions',
      });
      return;
    }
    if (currentPath === '/journal') {
      applyPageSEO({
        title: 'The Crumb Journal – Cake Craft & Stories | Crumb Club',
        description:
          'Read long-form essays from Crumb Club on zero-fondant cake craft, why cakes bring joy, and our pastry tasting guide.',
        path: '/journal',
      });
      return;
    }
    if (currentPath === '/cakes') {
      applyPageSEO(CATEGORY_SEO.all);
      return;
    }
    applyPageSEO(DEFAULT_SEO, window.location.pathname !== '/');
  }, [isNotFound, selectedProductForModal, activeArticleSlug, isCustomBuilderOpen, activeFilterCategory]);

  // Persistence for Saved Shortlist
  useEffect(() => {
    try {
      localStorage.setItem('crumb_wishlist', JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlist]);

  const setSelectedCountry = (country: DeliveryCountry) => {
    setSelectedCountryState(country);
    setCurrencyState(country.currency);
  };

  const setCurrency = (curr: CurrencyCode) => {
    setCurrencyState(curr);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  return (
    <StoreContext.Provider
      value={{
        products,
        currency,
        selectedCountry,
        wishlist,

        isEnquiryModalOpen,
        enquiryPrefill,
        isCustomBuilderOpen,
        selectedProductForModal,
        activeArticleSlug,
        isNotFound,
        searchQuery,
        activeFilterMood,
        activeFilterOccasion,
        activeFilterCategory,

        setCurrency,
        setSelectedCountry,
        toggleWishlist,
        isInWishlist,

        openEnquiryModal,
        closeEnquiryModal,
        setIsCustomBuilderOpen,
        setSelectedProductForModal,
        setActiveArticleSlug,
        setIsNotFound,
        navigateToHome,
        setSearchQuery,
        setActiveFilterMood,
        setActiveFilterOccasion,
        setActiveFilterCategory,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
