import React from 'react';
import { Mail } from 'lucide-react';
import { useStore, CONTACT_EMAIL } from '../context/StoreContext';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Are Crumb Club cakes 100% eggless and zero-fondant?',
    answer:
      'Yes, every cake in our catalogue is 100% eggless and finished with zero rolled fondant or palm-oil shortening. We craft our frostings exclusively with pure cultured dairy butter, whipped chantilly cream, and Valrhona chocolate ganache.',
  },
  {
    question: 'How do I place a custom or catalogue enquiry?',
    answer: `Select any cake from the catalogue or design your own in our Custom Cake Studio, then submit an enquiry directly to ${CONTACT_EMAIL}. We confirm availability, date slots, and final customization within a few hours.`,
  },
  {
    question: 'Which cake is best for birthdays, parties, or gifting?',
    answer:
      'Cherry Bomb (70% Valrhona dark chocolate with Luxardo cherries) is our signature evening party favourite, Biscoff Lotus Meltdown is our universal crowd-pleaser, and Strawberry Cloud Chiffon is ideal for daytime celebrations.',
  },
  {
    question: 'What size is a Korean bento cake and how many people does it serve?',
    answer:
      'Our Korean bento cakes weigh 350 grams (about 4 inches wide) and serve 1 to 2 people comfortably. Each arrives in an eco-friendly sugarcane box with wooden cutlery and a candle.',
  },
  {
    question: 'How should I store and serve my cake for peak flavour?',
    answer:
      'Keep your cake refrigerated below 4°C upon arrival and let buttercream or ganache cakes sit at room temperature for 15 to 20 minutes before slicing so the frosting softens to velvet.',
  },
  {
    question: 'Can I customize messages, colours, and multi-tier sizes?',
    answer:
      'Yes. You can add a hand-piped message up to 30 characters on any menu cake, or specify custom Lambeth piping, pastel palettes, and 1.5kg–2kg party tiers via the Custom Cake Studio.',
  },
];

export const FAQSection: React.FC = () => {
  const { openEnquiryModal, setActiveFilterCategory } = useStore();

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
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E93B81]">
              Catalogue Guide &amp; Answers
            </p>
            <h2
              id="faq-heading"
              className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Everything you need to know about sizing, ingredients, and custom enquiries.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEnquiryModal()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#1A1615] hover:bg-[#E93B81] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer self-start lg:self-auto"
          >
            <Mail className="w-4 h-4" />
            <span>Ask via Email ({CONTACT_EMAIL})</span>
          </button>
        </div>

        {/* Direct Q&A Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-[#EAE4DC] space-y-2"
            >
              <h3 className="font-display font-bold text-lg text-[#1A1615] leading-snug">
                {item.question}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{item.answer}</p>
            </article>
          ))}
        </div>

        {/* Quick Size Comparison Table */}
        <div className="bg-white rounded-3xl border border-[#EAE4DC] p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-xl text-[#1A1615]">
                Cake Size &amp; Serving Guide
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600">
                Compare portion weights across our catalogue formats.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveFilterCategory('bento');
                document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs font-bold text-[#E93B81] hover:underline self-start sm:self-auto cursor-pointer min-h-[40px] inline-flex items-center"
            >
              Browse Bento &amp; Full Cakes →
            </button>
          </div>

          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b border-[#EAE4DC] text-[#7A7269] uppercase text-[11px] tracking-wider">
                  <th className="py-3 pr-4 font-bold">Cake Format</th>
                  <th className="py-3 pr-4 font-bold">Weight</th>
                  <th className="py-3 pr-4 font-bold">Servings</th>
                  <th className="py-3 font-bold">Ideal Occasion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE9] text-[#1A1615]">
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Korean Bento Box</td>
                  <td className="py-3.5 pr-4 tabular-nums">350g</td>
                  <td className="py-3.5 pr-4 tabular-nums">1–2 guests</td>
                  <td className="py-3.5 text-neutral-600">
                    Inside jokes, solo treats, desk surprises
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Half Kilo Signature</td>
                  <td className="py-3.5 pr-4 tabular-nums">500g</td>
                  <td className="py-3.5 pr-4 tabular-nums">4–6 guests</td>
                  <td className="py-3.5 text-neutral-600">
                    Intimate dinners, anniversaries, small birthdays
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Full Kilo Centerpiece</td>
                  <td className="py-3.5 pr-4 tabular-nums">1kg</td>
                  <td className="py-3.5 pr-4 tabular-nums">8–10 guests</td>
                  <td className="py-3.5 text-neutral-600">
                    House parties, Lambeth statement birthdays
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-bold">Party &amp; 2-Tier</td>
                  <td className="py-3.5 pr-4 tabular-nums">1.5kg–2kg</td>
                  <td className="py-3.5 pr-4 tabular-nums">12–22 guests</td>
                  <td className="py-3.5 text-neutral-600">
                    Milestone celebrations, team wins, showers
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
