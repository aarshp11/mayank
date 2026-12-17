import React from 'react';
import { Heart, Sparkles, Flame, Check } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section id="about-section" className="py-20 sm:py-28 bg-[#1A1615] text-[#FAF8F5] border-b border-neutral-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Large Editorial Typography */}
          <div className="lg:col-span-6 space-y-6">
            <span className="px-3.5 py-1 rounded-full border border-white/20 bg-white/5 text-xs font-black uppercase tracking-widest text-[#E93B81]">
              OUR PHILOSOPHY
            </span>

            <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-[-0.03em] leading-[0.95] text-white">
              WE LIKE CAKE.<br />
              <span className="text-[#E93B81] font-editorial italic font-normal">A WHOLE LOT.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-neutral-300 font-normal leading-relaxed">
              <p>
                Honestly? We got sick of lifeless grocery store sponge cakes smothered in cloying sugar fondant that nobody actually wanted to eat. 
                Celebrations deserved better.
              </p>
              <p>
                Crumb Club was built at the intersection of high fashion, internet culture, and world-class French pastry discipline. 
                We treat every cake like a couture drop: Valrhona single-origin chocolates, real organic Madagascar vanilla, 
                and hand-piped Victorian Lambeth swags that look as unbelievable on TikTok as they taste on your fork.
              </p>
            </div>

            {/* Quality Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <div className="w-5 h-5 rounded-full bg-[#E93B81] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>Zero artificial shortening</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <div className="w-5 h-5 rounded-full bg-[#E93B81] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>Small batch baked daily</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <div className="w-5 h-5 rounded-full bg-[#E93B81] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>100% pure dairy butter</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <div className="w-5 h-5 rounded-full bg-[#E93B81] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>Chilled temperature fleet</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Image Duo */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden aspect-[4/5] border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=78&w=640&h=800&auto=format&fit=crop&fm=webp"
                  alt="Artisan pastry chef handcrafting small-batch Crumb Club sponge cake"
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-center">
                <span className="font-mono font-black text-xl sm:text-2xl text-[#E93B81] block">48 Hours</span>
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider">From Oven to Doorstep</span>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-center">
                <span className="font-mono font-black text-xl sm:text-2xl text-white block">0% Fondant</span>
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider">100% Real Whipped Frosting</span>
              </div>
              <div className="rounded-3xl overflow-hidden aspect-[4/5] border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=78&w=640&h=800&auto=format&fit=crop&fm=webp"
                  alt="Velvet Valrhona dark chocolate ganache glaze on a layered Crumb Club cake"
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
