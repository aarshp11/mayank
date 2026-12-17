import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Heart, Star, CheckCircle, Instagram, Camera, Sparkles } from 'lucide-react';
import { CakeDump } from '../types';

export const CakeDumpsReviews: React.FC = () => {
  const { cakeDumps, likeCakeDump } = useStore();
  const [activePhotoModal, setActivePhotoModal] = useState<CakeDump | null>(null);

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF0F4] text-[#E93B81] text-xs font-black uppercase tracking-wider mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>COMMUNITY SOCIAL PROOF</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#1A1615] tracking-tight uppercase">
              CAKES IRL <span className="text-[#7A7269] font-editorial italic font-normal">(NO FILTER)</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-1 max-w-xl">
              Real cakes from real celebrations. Every single photo tagged by our community on Instagram and TikTok.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-[#E93B81] text-white rounded-full text-xs font-black uppercase tracking-wider transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @CrumbClub</span>
          </a>
        </div>

        {/* Cake Dumps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cakeDumps.map((dump) => (
            <div
              key={dump.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAE4DC] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo */}
              <div 
                onClick={() => setActivePhotoModal(dump)}
                className="relative aspect-square overflow-hidden bg-neutral-100 cursor-pointer group"
              >
                <img
                  src={dump.image}
                  alt={`${dump.cakeName} shared by Crumb Club customer ${dump.userName}`}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3 py-1.5 bg-white text-neutral-900 text-xs font-bold rounded-full shadow-md">
                    Expand Photo
                  </span>
                </div>
                <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] text-white font-medium">
                  {dump.cakeName}
                </div>
              </div>

              {/* Review Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  {/* Stars + Quote */}
                  <div className="flex items-center gap-1 text-amber-400 mb-2">
                    {[...Array(dump.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-800 font-semibold italic leading-relaxed">
                    "{dump.quote}"
                  </p>
                </div>

                {/* User Info & Likes */}
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={dump.avatar}
                      alt={`${dump.userName} profile avatar`}
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border border-neutral-200"
                    />
                    <div>
                      <div className="flex items-center gap-1 text-xs font-bold text-neutral-900">
                        <span>{dump.userName}</span>
                        {dump.verified && (
                          <CheckCircle className="w-3 h-3 text-[#E93B81] fill-[#E93B81] text-white" />
                        )}
                      </div>
                      <span className="text-[10px] text-neutral-400 block -mt-0.5">
                        {dump.date}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => likeCakeDump(dump.id)}
                    aria-label={`Like ${dump.userName}'s photo`}
                    className={`flex items-center gap-1 text-xs font-bold px-3 py-2 min-h-[40px] rounded-full transition-colors cursor-pointer ${
                      dump.hasLiked ? 'text-[#E93B81] bg-[#FAF0F4]' : 'text-neutral-500 hover:text-[#E93B81]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${dump.hasLiked ? 'fill-current' : ''}`} />
                    <span className="tabular-nums">{dump.likes}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Stat banner */}
        <div className="mt-12 p-6 bg-white rounded-3xl border border-[#EAE4DC] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF0F4] text-[#E93B81] flex items-center justify-center font-bold text-xl">
              👑
            </div>
            <div>
              <h4 className="font-display font-extrabold text-lg text-neutral-900">
                Tag @CrumbClub in your celebrations
              </h4>
              <p className="text-xs text-neutral-500">
                Get featured on our homepage and unlock 15% off your next birthday drop!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div>
              <span className="font-mono font-black text-xl text-neutral-900 block">4.9/5</span>
              <span className="text-[11px] text-neutral-400">Average Rating</span>
            </div>
            <div className="h-8 w-px bg-neutral-200"></div>
            <div>
              <span className="font-mono font-black text-xl text-neutral-900 block">99.4%</span>
              <span className="text-[11px] text-neutral-400">Flawless Delivery</span>
            </div>
          </div>
        </div>

      </div>

      {/* Expanded Photo Lightbox */}
      {activePhotoModal && (
        <div 
          onClick={() => setActivePhotoModal(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-square">
              <img
                src={activePhotoModal.image}
                alt={`${activePhotoModal.cakeName} customer photo`}
                width={640}
                height={640}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActivePhotoModal(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 bg-black/60 text-white rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-black cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E93B81]">
                  {activePhotoModal.cakeName}
                </span>
                <span className="text-xs text-neutral-400">{activePhotoModal.date}</span>
              </div>
              <p className="text-sm font-semibold text-neutral-800">
                "{activePhotoModal.quote}"
              </p>
              <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-600">Tagged by {activePhotoModal.userHandle}</span>
                <button
                  onClick={() => likeCakeDump(activePhotoModal.id)}
                  className="flex items-center gap-1.5 text-xs font-bold text-[#E93B81]"
                >
                  <Heart className={`w-4 h-4 ${activePhotoModal.hasLiked ? 'fill-current' : ''}`} />
                  <span>{activePhotoModal.likes} likes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
