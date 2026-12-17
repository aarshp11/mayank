import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, BookOpen, X, ChevronRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogArticles';
import { BlogArticle } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';

type CategoryFilter = 'All' | BlogArticle['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Craft & Ingredients',
  'Culture & Joy',
  'Tasting Guide',
];

export const BlogSection: React.FC = () => {
  const {
    products,
    currency,
    setSelectedProductForModal,
    setIsCustomBuilderOpen,
    activeArticleSlug,
    setActiveArticleSlug,
  } = useStore();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [readProgress, setReadProgress] = useState(0);
  const readerScrollRef = useRef<HTMLDivElement | null>(null);

  const selectedArticle =
    BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug) || null;

  const filteredArticles =
    activeCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedArticle) {
        setActiveArticleSlug(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle, setActiveArticleSlug]);

  useEffect(() => {
    if (selectedArticle) {
      setReadProgress(0);
      if (readerScrollRef.current) {
        readerScrollRef.current.scrollTop = 0;
      }
    }
  }, [selectedArticle]);

  const handleReaderScroll = () => {
    const el = readerScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  const handleImageError = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const openArticleByOffset = (delta: number) => {
    if (!selectedArticle) return;
    const currentIndex = BLOG_ARTICLES.findIndex((a) => a.id === selectedArticle.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + delta + BLOG_ARTICLES.length) % BLOG_ARTICLES.length;
    setActiveArticleSlug(BLOG_ARTICLES[nextIndex].slug);
  };

  const recommendedProducts = selectedArticle
    ? products.filter((p) => selectedArticle.recommendedProductIds.includes(p.id))
    : [];

  return (
    <section
      id="blog-section"
      aria-labelledby="journal-heading"
      className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EAE4DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EAE4DC]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E93B81]">
              The Crumb Journal
            </p>
            <h2
              id="journal-heading"
              className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight uppercase leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              Stories on craft, joy,{' '}
              <span className="font-editorial italic font-normal text-[#7A7269] lowercase">
                and the art of the slice.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-1">
              Long-form essays from our pastry directors, flavor architects, and culture editors on why ingredients matter and why cake remains our favorite excuse to gather.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter journal articles by topic"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F1ECE4] rounded-xl self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E93B81] ${
                    isActive
                      ? 'bg-[#1A1615] text-white shadow-sm'
                      : 'text-neutral-700 hover:text-[#1A1615] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        <div
          className={`mt-10 grid gap-8 ${
            filteredArticles.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {filteredArticles.map((article, idx) => (
            <article
              key={article.id}
              className="group bg-white rounded-3xl border border-[#EAE4DC] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div>
                {/* Cover Media */}
                <a
                  href={`/journal/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveArticleSlug(article.slug);
                  }}
                  className="relative w-full aspect-[4/3] overflow-hidden bg-[#F1ECE4] block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E93B81]"
                  aria-label={`Read article: ${article.title}`}
                >
                  {!brokenImages[article.id] ? (
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(article.id)}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4EDE4] to-[#E9DFD2]">
                      <BookOpen className="w-8 h-8 text-[#7A7269] mb-2" />
                      <span className="font-display font-bold text-sm text-[#1A1615]">
                        {article.title}
                      </span>
                    </div>
                  )}
                </a>

                {/* Card Copy */}
                <div className="p-6 sm:p-7 space-y-3">
                  {/* Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A7269] font-medium">
                    <span className="text-[#E93B81] font-semibold">
                      0{idx + 1}. {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                  </div>

                  <h3
                    className="font-display font-extrabold text-xl sm:text-[22px] text-[#1A1615] leading-snug tracking-tight group-hover:text-[#E93B81] transition-colors"
                    style={{ textWrap: 'balance' }}
                  >
                    <a
                      href={`/journal/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveArticleSlug(article.slug);
                      }}
                      className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
                    >
                      {article.title}
                    </a>
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#F3EFE9] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1A1615] truncate">
                    {article.author}
                  </p>
                  <p className="text-[11px] text-[#7A7269] truncate">
                    {article.authorRole}
                  </p>
                </div>

                <a
                  href={`/journal/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveArticleSlug(article.slug);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#1A1615] hover:bg-[#E93B81] text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E93B81]"
                >
                  <span>Read Essay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Long-Form Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
          onClick={() => setActiveArticleSlug(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] w-full max-w-4xl h-full sm:h-[92vh] sm:rounded-3xl border border-[#EAE4DC] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Top Sticky Reader Bar */}
            <div className="bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE4DC] shrink-0">
              <div className="px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#7A7269] min-w-0">
                  <span className="font-bold text-[#E93B81] whitespace-nowrap shrink-0">
                    {selectedArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{selectedArticle.readTime}</span>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline whitespace-nowrap">
                    {readProgress}% read
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openArticleByOffset(-1)}
                    className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[#E0D8CE] hover:bg-white text-[#1A1615] transition-colors cursor-pointer"
                    aria-label="Previous article"
                    title="Previous article"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openArticleByOffset(1)}
                    className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[#E0D8CE] hover:bg-white text-[#1A1615] transition-colors cursor-pointer"
                    aria-label="Next article"
                    title="Next article"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveArticleSlug(null)}
                    className="ml-1 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#1A1615] hover:bg-[#E93B81] text-white transition-colors cursor-pointer"
                    aria-label="Close article reader"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Subtle Reading Progress Bar */}
              <div className="h-[2px] w-full bg-[#EAE4DC]">
                <div
                  className="h-full bg-[#E93B81] transition-all duration-150"
                  style={{ width: `${readProgress}%` }}
                />
              </div>
            </div>

            {/* Scrollable Article Body */}
            <div
              ref={readerScrollRef}
              onScroll={handleReaderScroll}
              className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 sm:py-12"
            >
              <article className="max-w-2xl mx-auto space-y-8">
                {/* Article Header */}
                <header className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A7269] font-medium">
                    <span className="text-[#E93B81] font-bold">
                      {selectedArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedArticle.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedArticle.readTime}</span>
                  </div>

                  <h2
                    id="article-reader-title"
                    className="font-display font-black text-2xl sm:text-5xl text-[#1A1615] tracking-tight leading-[1.08]"
                    style={{ textWrap: 'balance' }}
                  >
                    {selectedArticle.title}
                  </h2>

                  <p className="font-editorial italic text-xl sm:text-2xl text-[#574F49] leading-snug">
                    {selectedArticle.subtitle}
                  </p>

                  <div className="pt-3 border-t border-[#EAE4DC] flex items-center justify-between text-xs text-[#7A7269]">
                    <div>
                      <span className="font-bold text-[#1A1615]">
                        By {selectedArticle.author}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{selectedArticle.authorRole}</span>
                    </div>
                  </div>
                </header>

                {/* Hero Cover Image */}
                <figure className="rounded-2xl overflow-hidden border border-[#EAE4DC] bg-[#F1ECE4]">
                  {!brokenImages[`modal-${selectedArticle.id}`] ? (
                    <img
                      src={selectedArticle.coverImage}
                      alt={selectedArticle.coverAlt}
                      width={800}
                      height={600}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(`modal-${selectedArticle.id}`)}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] flex items-center justify-center bg-[#EFE8DF] p-8 text-center">
                      <span className="font-editorial italic text-lg text-[#7A7269]">
                        {selectedArticle.coverAlt}
                      </span>
                    </div>
                  )}
                  <figcaption className="px-4 py-2.5 text-[11px] text-[#7A7269] bg-white border-t border-[#EAE4DC]">
                    {selectedArticle.coverAlt}
                  </figcaption>
                </figure>

                {/* Key Takeaways Summary Box */}
                <div className="p-6 bg-white rounded-2xl border border-[#EAE4DC] space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E93B81]">
                    In This Essay
                  </p>
                  <ul className="space-y-2 text-sm text-[#3C3633] leading-relaxed">
                    {selectedArticle.keyTakeaways.map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#7A7269] pt-0.5 tabular-nums">
                          0{index + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Article Sections */}
                <div className="space-y-9">
                  {selectedArticle.sections.map((section, idx) => (
                    <section key={idx} className="space-y-4">
                      <h3
                        className="font-display font-extrabold text-xl sm:text-2xl text-[#1A1615] tracking-tight leading-snug"
                        style={{ textWrap: 'balance' }}
                      >
                        {section.heading}
                      </h3>

                      <div className="space-y-4 text-[15px] sm:text-base text-[#302A28] leading-[1.75]">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      {section.callout && (
                        <blockquote className="my-6 p-6 rounded-2xl bg-white border border-[#EAE4DC] space-y-2">
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#E93B81]">
                            {section.callout.label}
                          </span>
                          <p className="font-editorial italic text-xl sm:text-2xl text-[#1A1615] leading-snug">
                            "{section.callout.quote}"
                          </p>
                        </blockquote>
                      )}
                    </section>
                  ))}
                </div>

                {/* Featured Cakes From This Story */}
                {recommendedProducts.length > 0 && (
                  <div className="pt-8 border-t border-[#EAE4DC] space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#E93B81]">
                          Taste The Story
                        </p>
                        <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1A1615]">
                          Cakes mentioned in this essay
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveArticleSlug(null);
                          setIsCustomBuilderOpen(true);
                        }}
                        className="text-xs font-bold text-[#1A1615] hover:text-[#E93B81] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                      >
                        <span>Or design your own</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {recommendedProducts.map((product) => (
                        <a
                          key={product.id}
                          href={`/cakes/${product.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveArticleSlug(null);
                            setSelectedProductForModal(product);
                          }}
                          className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#EAE4DC] hover:border-[#E93B81] text-left transition-colors cursor-pointer group min-h-[72px]"
                        >
                          <img
                            src={product.image}
                            alt={`${product.name} - ${product.defaultFlavour}`}
                            width={64}
                            height={64}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#F1ECE4]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-display font-bold text-sm text-[#1A1615] group-hover:text-[#E93B81] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#7A7269] truncate">
                              {product.defaultFlavour}
                            </p>
                            <p className="text-xs font-bold text-[#1A1615] mt-1 tabular-nums">
                              {formatPrice(product.priceINR, currency)}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#7A7269] group-hover:text-[#E93B81] shrink-0 mr-1" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Article Pagination */}
                <div className="pt-8 border-t border-[#EAE4DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openArticleByOffset(-1)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full border border-[#EAE4DC] bg-white hover:border-[#1A1615] text-xs font-bold text-[#1A1615] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Essay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openArticleByOffset(1)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#1A1615] hover:bg-[#E93B81] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Next Essay</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
