import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { BentoSection } from './components/BentoSection';
import { OccasionShowcase } from './components/OccasionShowcase';
import { BlogSection } from './components/BlogSection';
import { BrandStory } from './components/BrandStory';
import { FAQSection } from './components/FAQSection';
import { NotFoundPage } from './components/NotFoundPage';
import { Footer } from './components/Footer';
import { CustomCakeBuilder } from './components/CustomCakeBuilder';
import { ProductDetailModal } from './components/ProductDetailModal';
import { EnquiryModal } from './components/EnquiryModal';

const AppContent: React.FC = () => {
  const { isNotFound } = useStore();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1615] flex flex-col font-sans selection:bg-[#FAF0F4] selection:text-[#E93B81] overflow-x-clip">
      {/* Clean 3-Zone Sticky Header */}
      <Header />

      {/* Main Catalogue Flow */}
      <main className="flex-1 flex flex-col">
        {isNotFound ? (
          <NotFoundPage />
        ) : (
          <>
            <Hero />
            <CatalogSection />
            <BentoSection />
            <OccasionShowcase />
            <BlogSection />
            <BrandStory />
            <FAQSection />
          </>
        )}
      </main>

      {/* Catalogue Footer */}
      <Footer />

      {/* Catalogue Modals */}
      <CustomCakeBuilder />
      <ProductDetailModal />
      <EnquiryModal />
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
