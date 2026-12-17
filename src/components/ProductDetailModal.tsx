import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Check, 
  MapPin, 
  Calendar, 
  Clock, 
  Truck, 
  ShieldCheck, 
  Heart, 
  Sparkles,
  ChevronDown,
  ChevronUp,
  ShoppingBag
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';

export const ProductDetailModal: React.FC = () => {
  const { 
    selectedProductForModal, 
    setSelectedProductForModal, 
    currency, 
    selectedCountry,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsCartOpen,
    setIsCheckoutOpen,
    setActiveFilterCategory
  } = useStore();

  if (!selectedProductForModal) return null;

  const product = selectedProductForModal;
  const isFavorited = isInWishlist(product.id);

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);
  const [selectedFlavour, setSelectedFlavour] = useState(product.defaultFlavour);
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday!');
  const [pincode, setPincode] = useState(selectedCountry.samplePincode);
  const [deliveryStatus, setDeliveryStatus] = useState<string | null>(
    '⚡️ Delivery available in your location (Chilled Van Fleet)'
  );
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [deliverySlot, setDeliverySlot] = useState('4:00 PM - 7:00 PM (Evening)');
  const [expandedSection, setExpandedSection] = useState<'ingredients' | 'storage' | 'delivery' | null>('ingredients');

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode.trim()) return;
    const isExpress = selectedCountry.expressPincodes.some(p => pincode.includes(p));
    if (isExpress) {
      setDeliveryStatus('⚡️ 2-Hour Express Delivery Available in your zone!');
    } else {
      setDeliveryStatus('✨ Guaranteed Next-day Cold-chain Delivery Available.');
    }
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size: selectedSize,
      flavour: selectedFlavour,
      message: cakeMessage,
      quantity: 1,
      unitPriceINR: product.priceINR,
      selectedAddons: [],
    });
    setSelectedProductForModal(null);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size: selectedSize,
      flavour: selectedFlavour,
      message: cakeMessage,
      quantity: 1,
      unitPriceINR: product.priceINR,
      selectedAddons: [],
    });
    setSelectedProductForModal(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF8F5] w-full max-w-4xl rounded-none sm:rounded-3xl shadow-2xl border border-[#EAE4DC] flex flex-col h-full sm:h-auto sm:max-h-[92vh] overflow-hidden my-auto animate-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="p-4 border-b border-[#EAE4DC] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                setActiveFilterCategory(product.category);
                setSelectedProductForModal(null);
                setTimeout(() => document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' }), 80);
              }}
              className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-[#FAF0F4] hover:text-[#E93B81] text-neutral-800 text-[10px] font-mono font-bold transition-colors cursor-pointer shrink-0"
            >
              {product.category.toUpperCase()}
            </button>
            <span className="text-xs text-neutral-400">•</span>
            <span className="text-xs text-neutral-600 font-medium truncate">
              Freshly baked to order
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isFavorited ? 'border-[#E93B81] text-[#E93B81] bg-[#FAF0F4]' : 'border-neutral-200 text-neutral-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => setSelectedProductForModal(null)}
              aria-label="Close product details"
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          
          {/* Left Column: Gallery */}
          <div className="lg:col-span-5 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#EAE4DC] flex flex-col justify-between">
            <div className="space-y-4">
              {/* Main Active Image */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-neutral-100 border border-[#EAE4DC] shadow-inner">
                <img
                  src={selectedImage}
                  alt={`${product.name} - ${selectedFlavour}`}
                  width={720}
                  height={720}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                  {product.badges.map(b => (
                    <span key={b} className="px-2.5 py-0.5 bg-[#1A1615] text-white text-[10px] font-black uppercase rounded-full">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Thumbnails */}
              {product.gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.gallery.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                        selectedImage === imgUrl ? 'border-[#E93B81] ring-2 ring-[#E93B81]/20' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} cake view ${i + 1}`}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Guarantees */}
            <div className="mt-6 pt-4 border-t border-neutral-200 grid grid-cols-2 gap-3 text-xs text-neutral-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Real Dairy Butter</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E93B81] shrink-0" />
                <span>Chilled Delivery Fleet</span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Options & Details */}
          <div className="lg:col-span-7 p-5 sm:p-6 space-y-5">
            
            {/* Title & Price */}
            <div>
              <div className="flex items-center gap-2 text-xs mb-1">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-neutral-800">{product.rating}</span>
                <span className="text-neutral-400">({product.reviewsCount} customer reviews)</span>
              </div>

              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1A1615] tracking-tight">
                {product.name}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                {product.description}
              </p>

              <div className="flex items-baseline gap-2 mt-3">
                <span className="font-display font-black text-2xl text-[#1A1615]">
                  {formatPrice(product.priceINR, currency)}
                </span>
                {product.originalPriceINR && (
                  <span className="text-sm text-neutral-400 line-through">
                    {formatPrice(product.originalPriceINR, currency)}
                  </span>
                )}
                <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold ml-1">
                  Inclusive of all taxes
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                Choose Size:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#1A1615] text-white shadow-sm'
                        : 'bg-white border border-neutral-300 text-neutral-700 hover:border-neutral-500'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavour Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                Choose Flavour:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.flavours.map((flv) => (
                  <button
                    key={flv}
                    onClick={() => setSelectedFlavour(flv)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedFlavour === flv
                        ? 'bg-[#E93B81] text-white shadow-sm'
                        : 'bg-white border border-neutral-300 text-neutral-700 hover:border-neutral-500'
                    }`}
                  >
                    {flv}
                  </button>
                ))}
              </div>
            </div>

            {/* Message on Cake */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                Piped Message on Cake (Free):
              </label>
              <input
                type="text"
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value)}
                maxLength={30}
                placeholder="e.g. Happy Birthday Sasha!"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
              />
              <span className="text-[10px] text-neutral-400 block text-right">
                {cakeMessage.length}/30 characters
              </span>
            </div>

            {/* Postcode & Delivery Checker */}
            <form onSubmit={checkPincode} className="p-3.5 bg-white rounded-2xl border border-neutral-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-700">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#E93B81]" />
                  Check Postal Code ({selectedCountry.name}):
                </span>
                <span className="text-[11px] text-neutral-400">Express slots available</span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter postal code"
                  className="flex-1 px-3 py-2 text-base sm:text-xs rounded-lg border border-neutral-200 focus:outline-none focus:border-[#E93B81]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 min-h-[40px] bg-neutral-900 hover:bg-[#E93B81] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Verify
                </button>
              </div>

              {deliveryStatus && (
                <p className="text-xs font-semibold text-emerald-700">
                  {deliveryStatus}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-0.5">Date:</label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-2.5 py-2 text-base sm:text-xs border border-neutral-200 rounded-md bg-neutral-50"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-0.5">Slot:</label>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value)}
                    className="w-full px-2.5 py-2 text-base sm:text-xs border border-neutral-200 rounded-md bg-neutral-50"
                  >
                    <option>10:00 AM - 1:00 PM</option>
                    <option>1:00 PM - 4:00 PM</option>
                    <option>4:00 PM - 7:00 PM</option>
                    <option>7:00 PM - 10:00 PM</option>
                  </select>
                </div>
              </div>
            </form>

            {/* Desktop Action Buttons */}
            <div className="hidden sm:flex flex-row gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 min-h-[48px] bg-[#FAF0F4] hover:bg-[#E93B81] text-[#E93B81] hover:text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 min-h-[48px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Buy It Now</span>
              </button>
            </div>

            {/* Detailed Accordion Section */}
            <div className="pt-4 border-t border-neutral-200 space-y-2">
              
              {/* Ingredients & Dietary */}
              <div className="border border-neutral-200 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'ingredients' ? null : 'ingredients')}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-neutral-800 text-left"
                >
                  <span>What's Inside & Allergens</span>
                  {expandedSection === 'ingredients' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {expandedSection === 'ingredients' && (
                  <div className="p-4 pt-1 border-t border-neutral-100 text-xs text-neutral-600 space-y-2">
                    <p><strong>Ingredients:</strong> {product.ingredients.join(', ')}</p>
                    <p><strong>Allergens:</strong> {product.allergens.join(', ')}</p>
                    <div className="flex gap-1.5 flex-wrap pt-1">
                      {product.dietary.map(d => (
                        <span key={d} className="px-2 py-0.5 bg-neutral-100 text-neutral-700 rounded-full font-semibold text-[10px]">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Storage & Shelf Life */}
              <div className="border border-neutral-200 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'storage' ? null : 'storage')}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-neutral-800 text-left"
                >
                  <span>Storage & Shelf Life</span>
                  {expandedSection === 'storage' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {expandedSection === 'storage' && (
                  <div className="p-4 pt-1 border-t border-neutral-100 text-xs text-neutral-600 space-y-1">
                    <p>{product.storage}</p>
                    <p><strong>Shelf Life:</strong> {product.shelfLife}</p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* Sticky Mobile Action Bar */}
        <div className="sm:hidden p-3.5 bg-white border-t border-[#EAE4DC] flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleAddToCart}
            className="flex-1 py-3 min-h-[46px] bg-[#FAF0F4] hover:bg-[#E93B81] text-[#E93B81] hover:text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add</span>
          </button>

          <button
            onClick={handleBuyNow}
            className="flex-[1.4] py-3 min-h-[46px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Buy · {formatPrice(product.priceINR, currency)}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
