import React, { useState, useEffect } from 'react';
import {
  X,
  Star,
  Heart,
  ChevronDown,
  ChevronUp,
  Mail,
} from 'lucide-react';
import { useStore, CONTACT_EMAIL } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProductForModal,
    setSelectedProductForModal,
    currency,
    toggleWishlist,
    isInWishlist,
    openEnquiryModal,
    setActiveFilterCategory,
  } = useStore();

  const [selectedImage, setSelectedImage] = useState('');
  const [mainImgError, setMainImgError] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedFlavour, setSelectedFlavour] = useState('');
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday!');
  const [expandedSection, setExpandedSection] = useState<'ingredients' | 'storage' | null>(
    'ingredients'
  );

  useEffect(() => {
    if (selectedProductForModal) {
      setSelectedImage(selectedProductForModal.image);
      setMainImgError(false);
      setSelectedSize(selectedProductForModal.defaultSize);
      setSelectedFlavour(selectedProductForModal.defaultFlavour);
      setCakeMessage('Happy Birthday!');
    }
  }, [selectedProductForModal]);

  if (!selectedProductForModal) return null;

  const product = selectedProductForModal;
  const isFavorited = isInWishlist(product.id);

  const handleEnquire = () => {
    const prefill = {
      itemName: product.name,
      size: selectedSize || product.defaultSize,
      flavour: selectedFlavour || product.defaultFlavour,
      customMessage: cakeMessage,
      estimatedPrice: formatPrice(product.priceINR, currency),
    };
    setSelectedProductForModal(null);
    openEnquiryModal(prefill);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={() => setSelectedProductForModal(null)}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F5] w-full max-w-4xl rounded-none sm:rounded-3xl shadow-2xl border border-[#EAE4DC] flex flex-col h-full sm:h-auto sm:max-h-[92vh] overflow-hidden my-auto"
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#EAE4DC] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#7A7269] min-w-0">
            <button
              type="button"
              onClick={() => {
                setActiveFilterCategory(product.category);
                setSelectedProductForModal(null);
                setTimeout(
                  () =>
                    document
                      .getElementById('shop-section')
                      ?.scrollIntoView({ behavior: 'smooth' }),
                  80
                );
              }}
              className="font-semibold text-[#1A1615] hover:text-[#E93B81] capitalize transition-colors cursor-pointer whitespace-nowrap"
            >
              {product.category.replace('-', ' ')}
            </button>
            <span aria-hidden="true">·</span>
            <span className="truncate">100% Eggless Catalogue</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={isFavorited ? 'Remove from saved cakes' : 'Save cake'}
              className={`p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isFavorited
                  ? 'border-[#E93B81] text-[#E93B81] bg-[#FAF0F4]'
                  : 'border-[#EAE4DC] text-neutral-600 hover:border-[#1A1615]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setSelectedProductForModal(null)}
              aria-label="Close product details"
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-5 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#EAE4DC] space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F1ECE4] border border-[#EAE4DC]">
              {!mainImgError ? (
                <img
                  src={selectedImage || product.image}
                  alt={`${product.name} - ${selectedFlavour || product.defaultFlavour}`}
                  width={720}
                  height={720}
                  decoding="async"
                  onError={() => setMainImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4EDE4] to-[#E8DDD0]">
                  <span className="font-display font-bold text-lg text-[#1A1615]">
                    {product.name}
                  </span>
                </div>
              )}
            </div>

            {product.gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.gallery.map((imgUrl, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setSelectedImage(imgUrl);
                      setMainImgError(false);
                    }}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                      (selectedImage || product.image) === imgUrl
                        ? 'border-[#1A1615]'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} view ${i + 1}`}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="pt-2 text-xs text-[#7A7269] space-y-1">
              <p>Pure cultured dairy butter · Zero rolled fondant</p>
              <p>
                Direct questions:{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-[#1A1615] hover:text-[#E93B81] underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* Right Column: Catalogue Specifications & Enquiry */}
          <div className="lg:col-span-7 p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#7A7269]">
                <span className="inline-flex items-center gap-1 font-bold text-[#1A1615] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {product.rating}
                </span>
                <span>({product.reviewsCount} reviews)</span>
                <span aria-hidden="true">·</span>
                <span>100% Eggless</span>
              </div>

              <h2
                id="product-modal-title"
                className="font-display font-black text-2xl sm:text-3xl text-[#1A1615] tracking-tight"
              >
                {product.name}
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {product.description}
              </p>

              <div className="pt-1 flex items-baseline gap-2.5">
                <span className="font-display font-extrabold text-2xl text-[#1A1615] tabular-nums">
                  {formatPrice(product.priceINR, currency)}
                </span>
                <span className="text-xs text-[#7A7269]">
                  Reference price for {selectedSize || product.defaultSize}
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A7269]">
                Available Sizes
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      (selectedSize || product.defaultSize) === sz
                        ? 'bg-[#1A1615] text-white'
                        : 'bg-white border border-[#EAE4DC] text-neutral-700 hover:border-[#1A1615]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavour Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A7269]">
                Sponge &amp; Frosting Options
              </label>
              <div className="flex flex-wrap gap-2">
                {product.flavours.map((flv) => (
                  <button
                    key={flv}
                    type="button"
                    onClick={() => setSelectedFlavour(flv)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      (selectedFlavour || product.defaultFlavour) === flv
                        ? 'bg-[#E93B81] text-white'
                        : 'bg-white border border-[#EAE4DC] text-neutral-700 hover:border-[#1A1615]'
                    }`}
                  >
                    {flv}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Custom Message */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A7269]">
                Preferred Piped Message (Included in Enquiry)
              </label>
              <input
                type="text"
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value)}
                maxLength={30}
                placeholder="e.g. Happy Birthday!"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#EAE4DC] bg-white text-base sm:text-sm font-medium focus:outline-none focus:border-[#1A1615]"
              />
            </div>

            {/* Desktop Primary Enquiry Action */}
            <div className="hidden sm:flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleEnquire}
                className="flex-1 py-3.5 min-h-[48px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Enquire About This Cake</span>
              </button>
            </div>

            {/* Ingredients & Storage Accordion */}
            <div className="pt-3 border-t border-[#EAE4DC] space-y-2">
              <div className="border border-[#EAE4DC] rounded-2xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedSection(
                      expandedSection === 'ingredients' ? null : 'ingredients'
                    )
                  }
                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-[#1A1615] text-left cursor-pointer"
                >
                  <span>Ingredients &amp; Allergens</span>
                  {expandedSection === 'ingredients' ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {expandedSection === 'ingredients' && (
                  <div className="px-4 pb-4 pt-1 border-t border-[#F3EFE9] text-xs text-neutral-600 space-y-1.5">
                    <p>
                      <strong className="text-[#1A1615]">Ingredients:</strong>{' '}
                      {product.ingredients.join(', ')}
                    </p>
                    <p>
                      <strong className="text-[#1A1615]">Allergens:</strong>{' '}
                      {product.allergens.join(', ')}
                    </p>
                    <p>
                      <strong className="text-[#1A1615]">Dietary:</strong>{' '}
                      {product.dietary.join(' · ')}
                    </p>
                  </div>
                )}
              </div>

              <div className="border border-[#EAE4DC] rounded-2xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedSection(expandedSection === 'storage' ? null : 'storage')
                  }
                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-[#1A1615] text-left cursor-pointer"
                >
                  <span>Storage &amp; Shelf Life</span>
                  {expandedSection === 'storage' ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {expandedSection === 'storage' && (
                  <div className="px-4 pb-4 pt-1 border-t border-[#F3EFE9] text-xs text-neutral-600 space-y-1">
                    <p>{product.storage}</p>
                    <p>
                      <strong className="text-[#1A1615]">Shelf Life:</strong>{' '}
                      {product.shelfLife}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Mobile Action Bar */}
        <div className="sm:hidden p-3.5 bg-white border-t border-[#EAE4DC] flex items-center gap-3 shrink-0">
          <div className="min-w-0">
            <span className="font-display font-bold text-base text-[#1A1615] tabular-nums block">
              {formatPrice(product.priceINR, currency)}
            </span>
            <span className="text-[11px] text-[#7A7269] block truncate">
              {selectedSize || product.defaultSize}
            </span>
          </div>
          <button
            type="button"
            onClick={handleEnquire}
            className="flex-1 py-3 min-h-[46px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Enquire Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
