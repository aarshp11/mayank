import React from 'react';
import { Heart, Plus, Sparkles, Star } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    currency, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setSelectedProductForModal 
  } = useStore();

  const isFavorited = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size: product.defaultSize,
      flavour: product.defaultFlavour,
      message: 'Happy Birthday!',
      quantity: 1,
      unitPriceINR: product.priceINR,
      selectedAddons: [],
    });
  };

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case 'VIRAL':
        return 'bg-[#E93B81] text-white';
      case 'LIMITED DROP':
        return 'bg-purple-600 text-white animate-pulse';
      case 'BESTSELLER':
        return 'bg-[#1A1615] text-white';
      case 'NEW':
        return 'bg-emerald-600 text-white';
      default:
        return 'bg-neutral-800 text-white';
    }
  };

  return (
    <div
      onClick={() => setSelectedProductForModal(product)}
      className="group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-[#EAE4DC] hover:border-neutral-400 hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Image Gallery Frame */}
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <img
          src={product.image}
          alt={`${product.name} - ${product.defaultFlavour} eggless cake`}
          width={720}
          height={720}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />

        {/* Badges Container */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badges.map((badge) => (
            <span
              key={badge}
              className={`px-2.5 py-0.5 text-[10px] font-black tracking-wider uppercase rounded-full shadow-sm ${getBadgeStyle(badge)}`}
            >
              {badge}
            </span>
          ))}
          {product.isLimitedDrop && product.stockLeft && (
            <span className="px-2 py-0.5 text-[9px] font-bold bg-amber-100 text-amber-900 rounded-md">
              {product.stockLeft} left
            </span>
          )}
        </div>

        {/* Wishlist Heart Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isFavorited ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full backdrop-blur-md transition-all z-10 cursor-pointer ${
            isFavorited
              ? 'bg-[#E93B81] text-white'
              : 'bg-white/80 text-neutral-600 hover:text-[#E93B81] hover:bg-white'
          }`}
          title={isFavorited ? 'Remove from Sweet List' : 'Save to Sweet List'}
        >
          <Heart className="w-4 h-4 fill-current" />
        </button>

        {/* Bottom Bar Overlay on Hover */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
          <span className="text-white text-xs font-semibold">View Details & Customise</span>
          <span className="px-2 py-1 bg-white text-neutral-900 rounded-full text-[10px] font-black uppercase">
            Quick View
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </div>
            <span className="text-xs font-bold text-neutral-800">{product.rating}</span>
            <span className="text-[11px] text-neutral-400">({product.reviewsCount})</span>
            {product.dietary.includes('100% Eggless') && (
              <span className="ml-auto text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                Eggless
              </span>
            )}
          </div>

          {/* Title & Tagline */}
          <h3 className="font-display font-bold text-base sm:text-lg text-[#1A1615] group-hover:text-[#E93B81] transition-colors leading-snug line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Price & Action Button */}
        <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold text-base sm:text-lg text-[#1A1615]">
                {formatPrice(product.priceINR, currency)}
              </span>
              {product.originalPriceINR && (
                <span className="text-xs text-neutral-400 line-through">
                  {formatPrice(product.originalPriceINR, currency)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-neutral-400 block -mt-0.5">
              {product.defaultSize}
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            className="px-3.5 py-2.5 min-h-[44px] bg-[#FAF0F4] hover:bg-[#E93B81] text-[#E93B81] hover:text-white rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-200 flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
