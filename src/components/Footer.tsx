import React from 'react';
import { useStore, CONTACT_EMAIL } from '../context/StoreContext';
import { Mail, ArrowRight } from 'lucide-react';
import { SUPPORTED_COUNTRIES, CURRENCIES } from '../data/currencies';

export const Footer: React.FC = () => {
  const {
    selectedCountry,
    setSelectedCountry,
    setCurrency,
    setActiveFilterCategory,
    setIsCustomBuilderOpen,
    setIsNotFound,
    openEnquiryModal,
    navigateToHome,
  } = useStore();

  const handleNavClick = (category: string) => {
    setIsNotFound(false);
    if (category === 'custom') {
      setIsCustomBuilderOpen(true);
      return;
    }
    setActiveFilterCategory(category);
    setTimeout(() => {
      document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleSectionScroll = (sectionId: string) => {
    setIsNotFound(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <footer className="bg-[#1A1615] text-[#FAF8F5] pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Direct Contact Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-neutral-800 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E93B81]">
              Custom &amp; Bulk Enquiries
            </p>
            <h2
              className="font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Have a celebration date in mind?
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl">
              Write to our pastry desk directly at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-white font-semibold underline underline-offset-4 hover:text-[#E93B81]"
              >
                {CONTACT_EMAIL}
              </a>{' '}
              or send an enquiry with your preferred cake, flavour, and guest count.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="px-6 py-3.5 min-h-[46px] bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Open Enquiry Form</span>
            </button>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="px-6 py-3.5 min-h-[46px] border border-neutral-700 hover:border-white text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Email Directly</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Navigation Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <h3 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              Catalogue
            </h3>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('all')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  All Cake Creations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('bestsellers')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Signature Bestsellers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('bento')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Korean Bento Cakes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('custom')}
                  className="hover:text-[#E93B81] text-white font-semibold cursor-pointer py-0.5 text-left"
                >
                  Custom Cake Studio
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              Occasions
            </h3>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('birthday')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Birthday Cakes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('celebration')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Anniversaries &amp; Milestones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('gifting')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Gift Boxes &amp; Hampers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('brownies')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5 text-left"
                >
                  Fudge Brownie Boxes
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              Editorial &amp; Guide
            </h3>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionScroll('blog-section')}
                  className="hover:text-white transition-colors cursor-pointer text-left py-0.5"
                >
                  The Crumb Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionScroll('about-section')}
                  className="hover:text-white transition-colors cursor-pointer text-left py-0.5"
                >
                  Our Zero-Fondant Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionScroll('faq-section')}
                  className="hover:text-white transition-colors cursor-pointer text-left py-0.5"
                >
                  Sizing &amp; Storage FAQ
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-bold uppercase tracking-wider text-white text-sm">
              Direct Contact
            </h3>
            <p className="text-neutral-300 break-all">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-[#E93B81] transition-colors font-semibold"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="pt-1">
              <label className="text-[11px] text-neutral-500 block mb-1">
                Display Currency:
              </label>
              <select
                value={selectedCountry.code}
                onChange={(e) => {
                  const country = SUPPORTED_COUNTRIES.find((c) => c.code === e.target.value);
                  if (country) {
                    setSelectedCountry(country);
                    setCurrency(CURRENCIES[country.currency]);
                  }
                }}
                aria-label="Select region currency"
                className="w-full bg-neutral-900 border border-neutral-700 text-white rounded-xl px-3 py-2 text-base sm:text-xs font-semibold focus:outline-none focus:border-[#E93B81]"
              >
                {SUPPORTED_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name} ({c.currency})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <button
            type="button"
            onClick={navigateToHome}
            className="font-display font-black text-white text-base tracking-tight cursor-pointer hover:text-[#E93B81] transition-colors"
          >
            CRUMB CLUB
          </button>

          <p>
            © {new Date().getFullYear()} Crumb Club Patisserie Catalogue · Enquiries:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-neutral-300 hover:text-white">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
