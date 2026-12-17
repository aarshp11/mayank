import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, Gift } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';
import { EXTRA_ADDONS } from '../data/addons';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    toggleAddonInCartItem,
    currency,
    setIsCheckoutOpen,
    setActiveFilterCategory
  } = useStore();

  if (!isCartOpen) return null;

  const subtotalINR = cart.reduce((acc, item) => {
    const addonsTotal = (item.selectedAddons || []).reduce((sum, a) => sum + a.priceINR, 0);
    return acc + (item.unitPriceINR + addonsTotal) * item.quantity;
  }, 0);

  const deliveryFeeINR = subtotalINR > 1200 ? 0 : 99;
  const totalINR = subtotalINR + (subtotalINR > 0 ? deliveryFeeINR : 0);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F5] w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-[#EAE4DC] animate-in slide-in-from-right duration-300"
      >
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#EAE4DC] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#E93B81]" />
            <h2 className="font-display font-black text-xl text-[#1A1615] uppercase tracking-tight">
              YOUR SWEET CART
            </h2>
            <span className="text-xs font-mono font-bold bg-[#FAF0F4] text-[#E93B81] px-2 py-0.5 rounded-full">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping cart"
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-500 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF0F4] text-[#E93B81] mx-auto flex items-center justify-center text-2xl">
                🍰
              </div>
              <h3 className="font-display font-bold text-lg text-neutral-800">
                Your cart is looking lonely
              </h3>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                Main-character moments require cake. Add something viral from our fresh morning bake.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setActiveFilterCategory('all');
                  const el = document.getElementById('shop-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-2.5 bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full text-xs font-black uppercase tracking-wider transition-colors"
              >
                Browse Cakes
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div 
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-neutral-200 shadow-sm space-y-3"
                >
                  <div className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={72}
                      height={72}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-[72px] h-[72px] rounded-xl object-cover border border-neutral-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h4 className="font-display font-bold text-sm text-neutral-900 leading-tight truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-red-500 p-1 -mt-1 -mr-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        {item.size} · {item.flavour}
                      </p>

                      {item.message && (
                        <p className="text-[11px] text-[#E93B81] font-semibold italic mt-0.5 truncate">
                          "{item.message}"
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-neutral-100">
                        <span className="font-extrabold text-sm text-[#1A1615]">
                          {formatPrice(item.unitPriceINR, currency)}
                        </span>

                        <div className="flex items-center gap-2 border border-neutral-200 rounded-lg px-2 py-0.5 bg-neutral-50">
                          <button
                            onClick={() => updateCartQuantity(item.id, -1)}
                            className="text-neutral-500 hover:text-neutral-900 p-0.5"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs font-bold text-neutral-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, 1)}
                            className="text-neutral-500 hover:text-neutral-900 p-0.5"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* MAKE IT EXTRA: Addon Toggles for this item */}
                  <div className="pt-2 border-t border-dashed border-neutral-200">
                    <p className="text-[10px] font-black uppercase tracking-wider text-neutral-500 mb-1.5 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#E93B81]" />
                      MAKE IT EXTRA:
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {EXTRA_ADDONS.slice(0, 4).map((addon) => {
                        const isSelected = (item.selectedAddons || []).some(a => a.id === addon.id);
                        return (
                          <button
                            key={addon.id}
                            onClick={() => toggleAddonInCartItem(item.id, addon)}
                            className={`flex items-center justify-between p-1.5 rounded-lg border text-left text-[10px] transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#FAF0F4] border-[#E93B81] text-[#E93B81] font-bold'
                                : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                            }`}
                          >
                            <span className="truncate pr-1">
                              {addon.emoji} {addon.name.split('(')[0]}
                            </span>
                            <span className="font-mono flex-shrink-0">
                              +{formatPrice(addon.priceINR, currency)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>
              ))}
            </>
          )}
        </div>

        {/* Drawer Footer & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-[#EAE4DC] space-y-3">
            <div className="space-y-1.5 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-neutral-800">
                  {formatPrice(subtotalINR, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Chilled Express Delivery</span>
                <span className="font-mono font-semibold text-neutral-800">
                  {deliveryFeeINR === 0 ? (
                    <span className="text-emerald-700 font-bold">FREE</span>
                  ) : (
                    formatPrice(deliveryFeeINR, currency)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-neutral-400">
                <span>All GST / local taxes</span>
                <span>Included</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-neutral-200 text-sm font-bold text-neutral-900">
                <span>Total</span>
                <span className="font-display font-black text-lg text-[#E93B81]">
                  {formatPrice(totalINR, currency)}
                </span>
              </div>
            </div>

            <button
              onClick={handleProceedToCheckout}
              className="w-full py-4 bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed To Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
