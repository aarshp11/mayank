import React, { useState } from 'react';
import { Heart, Mail } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    currency,
    toggleWishlist,
    isInWishlist,
    setSelectedProductForModal,
    openEnquiryModal,
  } = useStore();
  const [imgError, setImgError] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const primaryTag = product.isBento
    ? 'Korean Bento'
    : product.badges[0]
    ? product.badges[0].charAt(0) + product.badges[0].slice(1).toLowerCase()
    : product.category.replace('-', ' ');

  const handleEnquire = (e: React.MouseEvent) => {
    e.stopPropagation();
    openEnquiryModal({
      itemName: product.name,
      size: product.defaultSize,
      flavour: product.defaultFlavour,
      estimatedPrice: formatPrice(product.priceINR, currency),
    });
  };

  return (
    <article
      onClick={() => setSelectedProductForModal(product)}
      className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-[#EAE4DC] hover:border-neutral-400 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer"
    >
      {/* Image Frame */}
      <div className="relative aspect-square overflow-hidden bg-[#F1ECE4]">
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.name} - ${product.defaultFlavour} eggless cake`}
            width={720}
            height={720}
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4EDE4] to-[#E8DDD0]">
            <span className="font-display font-bold text-base text-[#1A1615]">
              {product.name}
            </span>
          </div>
        )}

        {/* Save / Bookmark Action */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={
            isFavorited
              ? `Remove ${product.name} from saved cakes`
              : `Save ${product.name} to shortlist`
          }
          className={`absolute top-3 right-3 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full backdrop-blur-md transition-colors cursor-pointer ${
            isFavorited
              ? 'bg-[#E93B81] text-white'
              : 'bg-white/85 text-neutral-700 hover:text-[#E93B81] hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#7A7269] font-medium">
            <span className="capitalize truncate">
              {primaryTag} · 100% Eggless
            </span>
            <span className="tabular-nums text-[#1A1615] font-semibold shrink-0">
              ★ {product.rating}
            </span>
          </div>

          {/* Product Name & Flavour Note */}
          <h3 className="font-display font-bold text-lg text-[#1A1615] group-hover:text-[#E93B81] transition-colors leading-snug line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Reference Price & Enquiry Action */}
        <div className="pt-3.5 border-t border-[#F3EFE9] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="font-bold text-base sm:text-lg text-[#1A1615] tabular-nums block leading-tight">
              {formatPrice(product.priceINR, currency)}
            </span>
            <span className="text-[11px] text-[#7A7269] block truncate">
              {product.defaultSize}
            </span>
          </div>

          <button
            type="button"
            onClick={handleEnquire}
            className="px-4 py-2.5 min-h-[44px] bg-[#FAF8F5] hover:bg-[#1A1615] text-[#1A1615] hover:text-white border border-[#EAE4DC] hover:border-[#1A1615] rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Enquire</span>
          </button>
        </div>
      </div>
    </article>
  );
};
