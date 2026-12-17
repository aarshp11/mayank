import React from 'react';
import { ArrowRight, BookOpen, Home, ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BLOG_ARTICLES } from '../data/blogArticles';

export const NotFoundPage: React.FC = () => {
  const {
    navigateToHome,
    setActiveFilterCategory,
    setIsCustomBuilderOpen,
    setActiveArticleSlug,
    setIsNotFound,
  } = useStore();

  const goToCategory = (cat: string) => {
    setIsNotFound(false);
    setActiveFilterCategory(cat);
    setTimeout(() => {
      document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const goToStudio = () => {
    setIsNotFound(false);
    setIsCustomBuilderOpen(true);
  };

  const goToArticle = (slug: string) => {
    setIsNotFound(false);
    setActiveArticleSlug(slug);
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex-1 py-16 sm:py-28 bg-[#FAF8F5] flex items-center"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E93B81]">
            Error 404 · Page Not Found
          </p>
          <h1
            id="not-found-heading"
            className="font-display font-black text-4xl sm:text-6xl text-[#1A1615] tracking-tight uppercase leading-[1.02]"
            style={{ textWrap: 'balance' }}
          >
            This slice left{' '}
            <span className="font-editorial italic font-normal text-[#E93B81] lowercase">
              no crumbs.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto leading-relaxed">
            The page you tried to open does not exist or may have moved after a fresh menu drop. Jump back into our fresh-baked cakes, custom studio, or journal essays below.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome();
            }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#1A1615] hover:bg-[#E93B81] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
          <a
            href="/cakes"
            onClick={(e) => {
              e.preventDefault();
              goToCategory('all');
            }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#E93B81] hover:bg-[#d42d72] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop All Cakes</span>
          </a>
        </div>

        {/* Main Pages Directory */}
        <div className="bg-white rounded-3xl border border-[#EAE4DC] p-6 sm:p-8 text-left space-y-5">
          <h2 className="font-display font-extrabold text-base sm:text-lg text-[#1A1615] uppercase tracking-tight">
            Popular Destinations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="/bento-cakes"
              onClick={(e) => {
                e.preventDefault();
                goToCategory('bento');
              }}
              className="flex items-center justify-between p-4 min-h-[56px] rounded-2xl border border-[#EAE4DC] hover:border-[#E93B81] transition-colors group"
            >
              <div>
                <span className="block text-sm font-bold text-[#1A1615] group-hover:text-[#E93B81]">
                  Korean Bento Cakes
                </span>
                <span className="text-xs text-[#7A7269]">350g custom message boxes</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7A7269] group-hover:text-[#E93B81]" />
            </a>

            <a
              href="/custom-cake-studio"
              onClick={(e) => {
                e.preventDefault();
                goToStudio();
              }}
              className="flex items-center justify-between p-4 min-h-[56px] rounded-2xl border border-[#EAE4DC] hover:border-[#E93B81] transition-colors group"
            >
              <div>
                <span className="flex items-center gap-1.5 text-sm font-bold text-[#1A1615] group-hover:text-[#E93B81]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E93B81]" />
                  <span>Custom Cake Studio</span>
                </span>
                <span className="text-xs text-[#7A7269]">Design size, flavor &amp; piping</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7A7269] group-hover:text-[#E93B81]" />
            </a>

            <a
              href="/birthday-cakes"
              onClick={(e) => {
                e.preventDefault();
                goToCategory('birthday');
              }}
              className="flex items-center justify-between p-4 min-h-[56px] rounded-2xl border border-[#EAE4DC] hover:border-[#E93B81] transition-colors group"
            >
              <div>
                <span className="block text-sm font-bold text-[#1A1615] group-hover:text-[#E93B81]">
                  Birthday Cakes
                </span>
                <span className="text-xs text-[#7A7269]">100% eggless celebration drops</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7A7269] group-hover:text-[#E93B81]" />
            </a>

            <a
              href="/cake-gift-boxes"
              onClick={(e) => {
                e.preventDefault();
                goToCategory('gifting');
              }}
              className="flex items-center justify-between p-4 min-h-[56px] rounded-2xl border border-[#EAE4DC] hover:border-[#E93B81] transition-colors group"
            >
              <div>
                <span className="block text-sm font-bold text-[#1A1615] group-hover:text-[#E93B81]">
                  Luxury Gift Hampers
                </span>
                <span className="text-xs text-[#7A7269]">Florals, candles &amp; mini cakes</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7A7269] group-hover:text-[#E93B81]" />
            </a>
          </div>

          <div className="pt-4 border-t border-[#F3EFE9] space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7A7269] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#E93B81]" />
              <span>From The Crumb Journal</span>
            </p>
            <div className="flex flex-col gap-2">
              {BLOG_ARTICLES.map((article) => (
                <a
                  key={article.id}
                  href={`/journal/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goToArticle(article.slug);
                  }}
                  className="text-xs sm:text-sm font-semibold text-[#1A1615] hover:text-[#E93B81] inline-flex items-center justify-between py-1.5 border-b border-[#FAF8F5] last:border-0"
                >
                  <span>{article.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 ml-2" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
