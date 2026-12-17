import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BLOG_ARTICLES } from '../data/blogArticles';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Are Crumb Club cakes 100% eggless and zero-fondant?',
    answer:
      'Yes, every Crumb Club signature cake and Korean bento cake is 100% eggless and finished with zero rolled fondant or palm-oil shortening. We craft our frostings exclusively with pure cultured dairy butter, whipped chantilly cream, and single-origin Valrhona chocolate ganache.',
  },
  {
    question: 'How fast does Crumb Club deliver custom and birthday cakes?',
    answer:
      'Crumb Club offers 2-hour express chilled delivery in select metro postal codes and guaranteed next-day cold-chain delivery across India, the UK, the US, the UAE, and Singapore. Every cake is baked within 48 hours of arrival.',
  },
  {
    question: 'Which cake is best for birthdays, parties, or gifting?',
    answer:
      'Cherry Bomb (70% Valrhona dark chocolate with tart Luxardo cherries) is our top choice for evening birthday parties, Biscoff Lotus Meltdown is the universal crowd-pleaser, and Strawberry Cloud Chiffon wins for daytime brunches and lighter palates.',
  },
  {
    question: 'What size is a Korean bento cake and how many people does it serve?',
    answer:
      'Our Korean bento cakes weigh 350 grams (about 4 inches across) and serve 1 to 2 people comfortably. Each bento cake arrives in an eco-friendly sugarcane box complete with wooden cutlery and a candle.',
  },
  {
    question: 'How should I store and serve my cake for peak flavor?',
    answer:
      'Keep your cake refrigerated below 4°C upon arrival and take buttercream or chocolate ganache cakes out 15 to 20 minutes before slicing. Tempering lets pure cocoa butter and dairy butter soften to velvet for full aroma.',
  },
  {
    question: 'Can I add a custom piped message or design my own cake?',
    answer:
      'Yes, you can add a free hand-piped message up to 30 characters on any menu cake, or customize cake size, sponge flavor, Lambeth piping style, frosting colors, and toppers inside our 7-step Custom Cake Studio.',
  },
];

export const FAQSection: React.FC = () => {
  const { setActiveArticleSlug, setActiveFilterCategory, setIsCustomBuilderOpen } = useStore();

  const openGuideArticle = (slug: string) => {
    setActiveArticleSlug(slug);
    const el = document.getElementById('blog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="faq-section"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EAE4DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E93B81]">
              Cake Guide &amp; Answers
            </p>
            <h2
              id="faq-heading"
              className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight uppercase"
              style={{ textWrap: 'balance' }}
            >
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Clear answers on ingredients, eggless baking, sizing, and chilled delivery before you order.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openGuideArticle(BLOG_ARTICLES[2].slug)}
              className="inline-flex items-center gap-1.5 px-5 py-3 min-h-[44px] rounded-full border border-[#EAE4DC] bg-white hover:border-[#1A1615] text-xs font-bold text-[#1A1615] transition-colors cursor-pointer"
            >
              <span>Read Cake Tasting Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsCustomBuilderOpen(true)}
              className="inline-flex items-center gap-1.5 px-5 py-3 min-h-[44px] rounded-full bg-[#1A1615] hover:bg-[#E93B81] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <span>Design Custom Cake</span>
            </button>
          </div>
        </div>

        {/* Direct Q&A Grid (Optimized for Featured Snippets & AI Search) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-[#EAE4DC] space-y-2.5"
            >
              <h3 className="font-display font-bold text-lg text-[#1A1615] leading-snug">
                {item.question}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}
        </div>

        {/* Quick Cake Size & Occasion Comparison Table */}
        <div className="bg-white rounded-3xl border border-[#EAE4DC] p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-extrabold text-xl text-[#1A1615]">
                Which Cake Size Should You Order?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600">
                Compare servings and ideal occasions across our fresh-baked cake tiers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveFilterCategory('bento');
                const el = document.getElementById('shop-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs font-bold text-[#E93B81] hover:underline self-start sm:self-auto cursor-pointer min-h-[40px] inline-flex items-center"
            >
              Browse Bento &amp; Full Cakes →
            </button>
          </div>

          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-[#EAE4DC] text-[#7A7269] uppercase text-[11px] tracking-wider">
                  <th className="py-3 pr-4 font-bold">Cake Format</th>
                  <th className="py-3 pr-4 font-bold">Weight</th>
                  <th className="py-3 pr-4 font-bold">Servings</th>
                  <th className="py-3 font-bold">Best Occasion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE9] text-[#1A1615]">
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Korean Bento Box</td>
                  <td className="py-3.5 pr-4 tabular-nums">350g</td>
                  <td className="py-3.5 pr-4 tabular-nums">1–2 guests</td>
                  <td className="py-3.5 text-neutral-600">Inside jokes, solo treats, desk surprises</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Half Kilo Signature</td>
                  <td className="py-3.5 pr-4 tabular-nums">500g</td>
                  <td className="py-3.5 pr-4 tabular-nums">4–6 guests</td>
                  <td className="py-3.5 text-neutral-600">Intimate dinners, anniversaries, small birthdays</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Full Kilo Centerpiece</td>
                  <td className="py-3.5 pr-4 tabular-nums">1kg</td>
                  <td className="py-3.5 pr-4 tabular-nums">8–10 guests</td>
                  <td className="py-3.5 text-neutral-600">House parties, Lambeth statement birthdays</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Party &amp; 2-Tier</td>
                  <td className="py-3.5 pr-4 tabular-nums">1.5kg–2kg</td>
                  <td className="py-3.5 pr-4 tabular-nums">12–22 guests</td>
                  <td className="py-3.5 text-neutral-600">Milestone celebrations, team wins, showers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
