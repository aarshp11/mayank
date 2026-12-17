import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Clock, Flame, AlertCircle, Sparkles } from 'lucide-react';
import { formatPrice } from '../data/currencies';

export const LimitedDropBanner: React.FC = () => {
  const { products, currency, setSelectedProductForModal } = useStore();

  const dropProduct = products.find(p => p.isLimitedDrop) || products[0];

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 32,
    seconds: 48,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 sm:py-16 bg-[#1A1615] text-white border-y border-neutral-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/30 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Copy & Urgency Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-purple-600 text-white text-xs font-black uppercase tracking-wider rounded-full flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  LIMITED DROP #07
                </span>
                <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-bold rounded-full border border-amber-500/30">
                  ⚡️ Only {dropProduct.stockLeft || 7} boxes remaining
                </span>
              </div>

              <div>
                <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
                  MIDNIGHT POISON APPLE <span className="text-purple-400 font-editorial italic">DROP</span>
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl">
                  Simmered spiced apples, dark blackcurrant mousse, and a bleeding mirror glaze. 
                  Once this batch sells out, it will not return until next year.
                </p>
              </div>

              {/* Countdown Clocks */}
              <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-3 pt-2 max-w-sm sm:max-w-none">
                <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-2.5 sm:p-3 text-center sm:min-w-[70px]">
                  <span className="font-mono font-black text-xl sm:text-2xl text-white block tabular-nums">{timeLeft.days}</span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">Days</span>
                </div>
                <div className="hidden sm:block text-xl font-bold text-neutral-600">:</div>
                <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-2.5 sm:p-3 text-center sm:min-w-[70px]">
                  <span className="font-mono font-black text-xl sm:text-2xl text-white block tabular-nums">{timeLeft.hours}</span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">Hours</span>
                </div>
                <div className="hidden sm:block text-xl font-bold text-neutral-600">:</div>
                <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-2.5 sm:p-3 text-center sm:min-w-[70px]">
                  <span className="font-mono font-black text-xl sm:text-2xl text-white block tabular-nums">{timeLeft.minutes}</span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">Mins</span>
                </div>
                <div className="hidden sm:block text-xl font-bold text-neutral-600">:</div>
                <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-2.5 sm:p-3 text-center sm:min-w-[70px]">
                  <span className="font-mono font-black text-xl sm:text-2xl text-purple-400 block tabular-nums">{timeLeft.seconds}</span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">Secs</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSelectedProductForModal(dropProduct)}
                  className="w-full sm:w-auto px-8 py-3.5 min-h-[48px] bg-purple-600 hover:bg-purple-500 text-white rounded-full font-black text-xs uppercase tracking-wider transition-colors shadow-lg shadow-purple-600/30 cursor-pointer"
                >
                  Claim From This Drop ({formatPrice(dropProduct.priceINR, currency)})
                </button>
              </div>
            </div>

            {/* Right Product Image Visual */}
            <div className="lg:col-span-5 relative">
              <div 
                onClick={() => setSelectedProductForModal(dropProduct)}
                className="relative rounded-3xl overflow-hidden border border-neutral-700 shadow-xl cursor-pointer group"
              >
                <img
                  src={dropProduct.image}
                  alt={`${dropProduct.name} limited batch cake`}
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold text-white text-base truncate">{dropProduct.name}</p>
                    <p className="text-xs text-neutral-300 truncate">{dropProduct.defaultSize}</p>
                  </div>
                  <span className="px-3 py-1.5 bg-white text-black font-extrabold text-xs rounded-full shrink-0">
                    View Drop
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
