import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  CurrencyCode, 
  ExtraAddon, 
  Order, 
  BirthdayReminder, 
  CustomCakeConfig,
  CakeDump 
} from '../types';
import { INITIAL_PRODUCTS } from '../data/products';
import { SUPPORTED_COUNTRIES, DeliveryCountry } from '../data/currencies';
import { INITIAL_CAKE_DUMPS } from '../data/cakeDumps';
import { BLOG_ARTICLES } from '../data/blogArticles';
import {
  DEFAULT_SEO,
  CATEGORY_SEO,
  applyPageSEO,
  buildProductSEO,
  buildArticleSEO,
} from '../utils/seo';

interface StoreContextType {
  products: Product[];
  currency: CurrencyCode;
  selectedCountry: DeliveryCountry;
  cart: CartItem[];
  wishlist: string[]; // product IDs
  orders: Order[];
  activeTrackedOrder: Order | null;
  birthdayReminders: BirthdayReminder[];
  cakeDumps: CakeDump[];
  
  // Modals & Drawers
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  isTrackingOpen: boolean;
  isCustomBuilderOpen: boolean;
  isBirthdayModalOpen: boolean;
  isAccountModalOpen: boolean;
  isAdminCMSOpen: boolean;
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
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  toggleAddonInCartItem: (itemId: string, addon: ExtraAddon) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  placeOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => Order;
  setActiveTrackedOrder: (order: Order | null) => void;
  addBirthdayReminder: (reminder: Omit<BirthdayReminder, 'id'>) => void;
  removeBirthdayReminder: (id: string) => void;
  likeCakeDump: (dumpId: string) => void;
  
  // UI controls
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setIsTrackingOpen: (open: boolean) => void;
  setIsCustomBuilderOpen: (open: boolean) => void;
  setIsBirthdayModalOpen: (open: boolean) => void;
  setIsAccountModalOpen: (open: boolean) => void;
  setIsAdminCMSOpen: (open: boolean) => void;
  setSelectedProductForModal: (product: Product | null) => void;
  setActiveArticleSlug: (slug: string | null) => void;
  setIsNotFound: (notFound: boolean) => void;
  navigateToHome: () => void;
  setSearchQuery: (query: string) => void;
  setActiveFilterMood: (mood: string | null) => void;
  setActiveFilterOccasion: (occasion: string | null) => void;
  setActiveFilterCategory: (category: string) => void;
  
  // CMS Actions
  updateProduct: (updated: Product) => void;
  updateOrderStatus: (orderId: string, status: Order['delivery']['status']) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('crumb_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [selectedCountry, setSelectedCountryState] = useState<DeliveryCountry>(() => {
    return SUPPORTED_COUNTRIES[0]; // Default India, switchable to US, UK, UAE, SG
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>('INR');

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('crumb_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('crumb_wishlist');
    return saved ? JSON.parse(saved) : ['cherry-bomb', 'certified-lover-heart'];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('crumb_orders');
    if (saved) return JSON.parse(saved);
    // Initial sample order for order tracking demo
    return [
      {
        id: 'ord-sample-1',
        orderNumber: 'CC-94821',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        customer: {
          name: 'Sasha Verma',
          email: 'sasha@example.com',
          phone: '+91 98201 44521',
          address: 'Apt 4B, Silver Oak Heights, Bandra West',
          city: 'Mumbai',
          pincode: '400050',
          country: 'India',
        },
        delivery: {
          date: 'Today',
          timeSlot: '6:00 PM - 8:00 PM',
          status: 'out-for-delivery',
          estimatedTime: '45 mins away',
          courierName: 'Kabir (Express Pastry Delivery)',
          courierPhone: '+91 98920 11223',
        },
        items: [
          {
            name: 'Cherry Bomb',
            size: '1kg (Serves 8-10)',
            flavour: 'Dark Chocolate Cherry',
            quantity: 1,
            priceINR: 1299,
            message: 'hbd gorgeous',
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=75&w=400&h=400&auto=format&fit=crop&fm=webp',
          }
        ],
        addOns: [
          {
            id: 'vintage-candles',
            name: 'Y2K Twisted Pastel Candles',
            tagline: 'Aesthetic candles',
            priceINR: 199,
            emoji: '🕯️',
          }
        ],
        subtotalINR: 1299,
        deliveryFeeINR: 99,
        discountINR: 0,
        totalINR: 1597,
        currency: 'INR',
        paymentMethod: 'UPI',
        paymentStatus: 'paid',
      }
    ];
  });

  const [activeTrackedOrder, setActiveTrackedOrder] = useState<Order | null>(orders[0] || null);

  const [birthdayReminders, setBirthdayReminders] = useState<BirthdayReminder[]>(() => {
    const saved = localStorage.getItem('crumb_birthdays');
    return saved ? JSON.parse(saved) : [
      {
        id: 'bday-1',
        name: 'Maya (Bestie)',
        relationship: 'Best Friend',
        birthDate: '09-18',
        notes: 'Obsessed with Biscoff cakes & Y2K bows',
        favoriteFlavour: 'Biscoff Caramel Crunch',
      },
      {
        id: 'bday-2',
        name: 'Mom',
        relationship: 'Mother',
        birthDate: '10-04',
        notes: 'Loves fresh strawberry cream, eggless strictly',
        favoriteFlavour: 'Wild Strawberry & Cream',
      }
    ];
  });

  const [cakeDumps, setCakeDumps] = useState<CakeDump[]>(INITIAL_CAKE_DUMPS);

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isCustomBuilderOpen, setIsCustomBuilderOpen] = useState(false);
  const [isBirthdayModalOpen, setIsBirthdayModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isAdminCMSOpen, setIsAdminCMSOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilterMood, setActiveFilterMood] = useState<string | null>(null);
  const [activeFilterOccasion, setActiveFilterOccasion] = useState<string | null>(null);
  const [activeFilterCategory, setActiveFilterCategory] = useState<string>('all');

  const navigateToHome = () => {
    setIsNotFound(false);
    setSelectedProductForModal(null);
    setActiveArticleSlug(null);
    setIsCustomBuilderOpen(false);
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
  }, []);

  // Update <title>, <meta description>, self-referencing canonical, OG tags, and JSON-LD dynamically
  useEffect(() => {
    if (isNotFound) {
      applyPageSEO(
        {
          title: 'Page Not Found (404) | Crumb Club',
          description:
            'The page you requested could not be found. Browse our 100% eggless birthday cakes, Korean bento boxes, and custom cake studio.',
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
          'Design your bespoke 100% eggless cake online. Choose cake size, sponge flavor, Lambeth piping style, frosting colors, toppers, and piped text.',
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
        title: 'Shop Cakes by Occasion & Celebration | Crumb Club',
        description:
          'Find 100% eggless cakes for birthdays, anniversaries, friendships, graduations, and everyday celebrations with chilled delivery.',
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

  // Persistence
  useEffect(() => {
    localStorage.setItem('crumb_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('crumb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('crumb_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('crumb_birthdays', JSON.stringify(birthdayReminders));
  }, [birthdayReminders]);

  useEffect(() => {
    localStorage.setItem('crumb_products', JSON.stringify(products));
  }, [products]);

  const setSelectedCountry = (country: DeliveryCountry) => {
    setSelectedCountryState(country);
    setCurrencyState(country.currency);
  };

  const setCurrency = (curr: CurrencyCode) => {
    setCurrencyState(curr);
  };

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    const newItem: CartItem = {
      ...item,
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      selectedAddons: item.selectedAddons || [],
    };
    setCart(prev => [newItem, ...prev]);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const toggleAddonInCartItem = (itemId: string, addon: ExtraAddon) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        const currentAddons = item.selectedAddons || [];
        const exists = currentAddons.some(a => a.id === addon.id);
        const updated = exists 
          ? currentAddons.filter(a => a.id !== addon.id)
          : [...currentAddons, addon];
        return { ...item, selectedAddons: updated };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const placeOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => {
    const orderNumber = `CC-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
    };
    setOrders(prev => [newOrder, ...prev]);
    setActiveTrackedOrder(newOrder);
    clearCart();
    return newOrder;
  };

  const addBirthdayReminder = (reminder: Omit<BirthdayReminder, 'id'>) => {
    const newReminder: BirthdayReminder = {
      ...reminder,
      id: `bday-${Date.now()}`,
    };
    setBirthdayReminders(prev => [...prev, newReminder]);
  };

  const removeBirthdayReminder = (id: string) => {
    setBirthdayReminders(prev => prev.filter(r => r.id !== id));
  };

  const likeCakeDump = (dumpId: string) => {
    setCakeDumps(prev => prev.map(dump => {
      if (dump.id === dumpId) {
        const hasLiked = dump.hasLiked;
        return {
          ...dump,
          hasLiked: !hasLiked,
          likes: hasLiked ? dump.likes - 1 : dump.likes + 1,
        };
      }
      return dump;
    }));
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const updateOrderStatus = (orderId: string, status: Order['delivery']['status']) => {
    setOrders(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updated = {
          ...ord,
          delivery: { ...ord.delivery, status },
        };
        if (activeTrackedOrder?.id === orderId) {
          setActiveTrackedOrder(updated);
        }
        return updated;
      }
      return ord;
    }));
  };

  return (
    <StoreContext.Provider value={{
      products,
      currency,
      selectedCountry,
      cart,
      wishlist,
      orders,
      activeTrackedOrder,
      birthdayReminders,
      cakeDumps,

      isCartOpen,
      isCheckoutOpen,
      isTrackingOpen,
      isCustomBuilderOpen,
      isBirthdayModalOpen,
      isAccountModalOpen,
      isAdminCMSOpen,
      selectedProductForModal,
      activeArticleSlug,
      isNotFound,
      searchQuery,
      activeFilterMood,
      activeFilterOccasion,
      activeFilterCategory,

      setCurrency,
      setSelectedCountry,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleAddonInCartItem,
      clearCart,
      toggleWishlist,
      isInWishlist,
      placeOrder,
      setActiveTrackedOrder,
      addBirthdayReminder,
      removeBirthdayReminder,
      likeCakeDump,

      setIsCartOpen,
      setIsCheckoutOpen,
      setIsTrackingOpen,
      setIsCustomBuilderOpen,
      setIsBirthdayModalOpen,
      setIsAccountModalOpen,
      setIsAdminCMSOpen,
      setSelectedProductForModal,
      setActiveArticleSlug,
      setIsNotFound,
      navigateToHome,
      setSearchQuery,
      setActiveFilterMood,
      setActiveFilterOccasion,
      setActiveFilterCategory,

      updateProduct,
      updateOrderStatus,
    }}>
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
