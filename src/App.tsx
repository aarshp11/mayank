import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ShopByMood } from './components/ShopByMood';
import { CatalogSection } from './components/CatalogSection';
import { TrendingDrops } from './components/TrendingDrops';
import { BentoSection } from './components/BentoSection';
import { OccasionShowcase } from './components/OccasionShowcase';
import { GiftingSection } from './components/GiftingSection';
import { LimitedDropBanner } from './components/LimitedDropBanner';
import { CakeDumpsReviews } from './components/CakeDumpsReviews';
import { BlogSection } from './components/BlogSection';
import { BrandStory } from './components/BrandStory';
import { FAQSection } from './components/FAQSection';
import { NotFoundPage } from './components/NotFoundPage';
import { Footer } from './components/Footer';
import { BirthdayReminderBanner, BirthdayReminderModal } from './components/BirthdayReminderModal';
import { CustomCakeBuilder } from './components/CustomCakeBuilder';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';

const AppContent: React.FC = () => {
  const { isNotFound } = useStore();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1615] flex flex-col font-sans selection:bg-[#FAF0F4] selection:text-[#E93B81] overflow-x-clip">
      {/* Top Birthday Reminder Alert Banner */}
      <BirthdayReminderBanner />

      {/* Main Sticky Global Header */}
      <Header />

      {/* Main Page Flow */}
      <main className="flex-1 flex flex-col">
        {isNotFound ? (
          <NotFoundPage />
        ) : (
          <>
            <Hero />
            <ShopByMood />
            <CatalogSection />
            <TrendingDrops />
            <BentoSection />
            <OccasionShowcase />
            <LimitedDropBanner />
            <GiftingSection />
            <CakeDumpsReviews />
            <BlogSection />
            <BrandStory />
            <FAQSection />
          </>
        )}
      </main>

      {/* Editorial Footer */}
      <Footer />

      {/* Interactive Global Drawers & Modals */}
      <CustomCakeBuilder />
      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderTrackingModal />
      <BirthdayReminderModal />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
