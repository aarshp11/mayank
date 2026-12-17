import React, { useState } from 'react';
import { 
  X, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  CreditCard, 
  Smartphone, 
  ShieldCheck, 
  MapPin, 
  Calendar, 
  Clock, 
  Sparkles 
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';
import { OrderItemSummary } from '../types';

export const CheckoutModal: React.FC = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    currency, 
    selectedCountry, 
    placeOrder, 
    setIsTrackingOpen 
  } = useStore();

  const [step, setStep] = useState(1);
  const [name, setName] = useState('Sasha Verma');
  const [email, setEmail] = useState('sasha.verma@example.com');
  const [phone, setPhone] = useState('+91 98201 44521');
  const [address, setAddress] = useState('Flat 402, Rosewood Heights, Hill Road');
  const [city, setCity] = useState(selectedCountry.cities[0] || 'Mumbai');
  const [pincode, setPincode] = useState(selectedCountry.samplePincode);
  const [specialNotes, setSpecialNotes] = useState('Please ring bell twice. Leave with concierge if not available.');
  
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('4:00 PM - 7:00 PM (Evening Party Slot)');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Apple Pay' | 'Credit / Debit Card' | 'Google Pay'>('UPI');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null);

  if (!isCheckoutOpen) return null;

  const subtotalINR = cart.reduce((acc, item) => {
    const addonsTotal = (item.selectedAddons || []).reduce((sum, a) => sum + a.priceINR, 0);
    return acc + (item.unitPriceINR + addonsTotal) * item.quantity;
  }, 0);

  const deliveryFeeINR = subtotalINR > 1200 ? 0 : 99;
  const totalINR = subtotalINR + deliveryFeeINR;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderItems: OrderItemSummary[] = cart.map(item => ({
      name: item.name,
      size: item.size,
      flavour: item.flavour,
      quantity: item.quantity,
      priceINR: item.unitPriceINR,
      message: item.message,
      image: item.image,
    }));

    const allAddons = cart.flatMap(i => i.selectedAddons || []);

    setTimeout(() => {
      const order = placeOrder({
        customer: {
          name,
          email,
          phone,
          address,
          city,
          pincode,
          country: selectedCountry.name,
          specialNotes,
        },
        delivery: {
          date: deliveryDate,
          timeSlot,
          status: 'confirmed',
          estimatedTime: 'Tomorrow ' + timeSlot.split(' ')[0],
          courierName: 'Arjun (Cold-Chain Specialist)',
          courierPhone: '+91 99881 22334',
        },
        items: orderItems,
        addOns: allAddons,
        subtotalINR,
        deliveryFeeINR,
        discountINR: 0,
        totalINR,
        currency,
        paymentMethod,
        paymentStatus: 'paid',
      });

      setIsSubmitting(false);
      setConfirmedOrder(order);
    }, 800);
  };

  const handleFinishAndTrack = () => {
    setIsCheckoutOpen(false);
    setIsTrackingOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6 overflow-y-auto">
      <div className="bg-[#FAF8F5] rounded-none sm:rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#EAE4DC] flex flex-col h-full sm:h-auto sm:max-h-[92vh] my-auto animate-in zoom-in-95">
        
        {/* Header */}
        <div className="p-5 border-b border-[#EAE4DC] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#E93B81] text-white flex items-center justify-center text-xs font-bold">
              ✓
            </span>
            <h2 className="font-display font-black text-xl text-[#1A1615] uppercase tracking-tight">
              Express Checkout
            </h2>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            aria-label="Close checkout"
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Tabs */}
        {!confirmedOrder && (
          <div className="bg-neutral-100 px-4 sm:px-6 py-3 border-b border-neutral-200 flex items-center justify-between text-[11px] sm:text-xs font-bold text-neutral-500 gap-2 whitespace-nowrap">
            <span className={step >= 1 ? 'text-[#E93B81]' : ''}>1. Details</span>
            <span aria-hidden="true">→</span>
            <span className={step >= 2 ? 'text-[#E93B81]' : ''}>2. Delivery Slot</span>
            <span aria-hidden="true">→</span>
            <span className={step >= 3 ? 'text-[#E93B81]' : ''}>3. Payment</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 flex-1 overflow-y-auto">
          
          {confirmedOrder ? (
            /* Celebration Confirmation View */
            <div className="text-center py-8 space-y-5 animate-in fade-in">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-3xl shadow-inner">
                🎉
              </div>

              <div>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-black uppercase tracking-wider rounded-full border border-emerald-200">
                  Payment Verified · Order Placed
                </span>
                <h3 className="font-display font-black text-3xl text-neutral-900 mt-2 uppercase">
                  YOUR CAKE IS OFFICIALLY BOOKED!
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Order Number: <strong className="font-mono text-[#E93B81]">{confirmedOrder.orderNumber}</strong>
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  A receipt & real-time tracking link have been sent to {confirmedOrder.customer.email}.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-neutral-200 max-w-md mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Recipient:</span>
                  <span className="font-bold text-neutral-800">{confirmedOrder.customer.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Scheduled for:</span>
                  <span className="font-bold text-neutral-800">
                    {confirmedOrder.delivery.date} ({confirmedOrder.delivery.timeSlot})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Destination:</span>
                  <span className="font-bold text-neutral-800 truncate max-w-[200px]">
                    {confirmedOrder.customer.address}, {confirmedOrder.customer.city}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-100 font-bold">
                  <span>Total Paid:</span>
                  <span className="text-[#E93B81]">{formatPrice(confirmedOrder.totalINR, currency)}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  onClick={handleFinishAndTrack}
                  className="px-8 py-3.5 bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full font-black text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer"
                >
                  Track Cake In Real-Time 🍰
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-5">
              
              {/* STEP 1: RECIPIENT */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                        Full Name / Recipient:
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                        Phone (for courier updates):
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Email Address (for invoice & tracking):
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Full Street Address / Apartment / Landmark:
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                        City:
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                        Postal Code:
                      </label>
                      <input
                        type="text"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: DELIVERY DATE & TIME */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Choose Delivery Date:
                    </label>
                    <input
                      type="date"
                      required
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                      Select Chilled Delivery Window:
                    </label>
                    <div className="space-y-2">
                      {[
                        '10:00 AM - 1:00 PM (Morning Slot)',
                        '1:00 PM - 4:00 PM (Afternoon Slot)',
                        '4:00 PM - 7:00 PM (Evening Party Slot)',
                        '7:00 PM - 10:00 PM (Night Owls Slot)',
                      ].map((slot) => (
                        <div
                          key={slot}
                          onClick={() => setTimeSlot(slot)}
                          className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer ${
                            timeSlot === slot ? 'border-[#1A1615] bg-white shadow-sm font-bold text-neutral-900' : 'border-neutral-200 bg-white/50 text-neutral-600'
                          }`}
                        >
                          <span className="text-xs">{slot}</span>
                          {timeSlot === slot && <Check className="w-4 h-4 text-[#E93B81]" />}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Special Courier Delivery Instructions (Optional):
                    </label>
                    <input
                      type="text"
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-base sm:text-sm font-medium focus:outline-none focus:border-[#E93B81]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: PAYMENT */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    Select Instant Payment Gateway:
                  </label>

                  <div className="space-y-2">
                    {[
                      { id: 'UPI', label: 'UPI / QR Scan (Google Pay, PhonePe, Paytm)', icon: '⚡️' },
                      { id: 'Apple Pay', label: 'Apple Pay / Instant One-Touch', icon: '' },
                      { id: 'Credit / Debit Card', label: 'Cards (Visa, Mastercard, Amex)', icon: '💳' },
                      { id: 'Google Pay', label: 'Google Pay Web Direct', icon: 'G' },
                    ].map((m) => (
                      <div
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer ${
                          paymentMethod === m.id ? 'border-[#1A1615] bg-white shadow-sm font-bold text-neutral-900' : 'border-neutral-200 bg-white/50 text-neutral-600'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-base font-bold">{m.icon}</span>
                          <span className="text-xs font-semibold">{m.label}</span>
                        </div>
                        {paymentMethod === m.id && <Check className="w-4 h-4 text-[#E93B81]" />}
                      </div>
                    ))}
                  </div>

                  {/* Order Summary Recap */}
                  <div className="p-4 bg-white rounded-2xl border border-neutral-200 text-xs space-y-1.5">
                    <div className="flex justify-between text-neutral-500">
                      <span>Items count:</span>
                      <span>{cart.length} item(s)</span>
                    </div>
                    <div className="flex justify-between text-neutral-500">
                      <span>Express Chilled Transit:</span>
                      <span className="text-emerald-700 font-bold">
                        {deliveryFeeINR === 0 ? 'FREE' : formatPrice(deliveryFeeINR, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-neutral-100 font-bold text-sm text-neutral-900">
                      <span>Grand Total:</span>
                      <span className="text-[#E93B81] font-display font-black text-base">
                        {formatPrice(totalINR, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Navigation Buttons */}
              <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-4 py-2.5 min-h-[44px] border border-neutral-300 rounded-full text-xs font-bold uppercase text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                  >
                    Back
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="px-6 py-3 min-h-[44px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3.5 min-h-[48px] bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-full font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#E93B81]/30 cursor-pointer"
                  >
                    {isSubmitting ? 'Securing Cake...' : `Pay ${formatPrice(totalINR, currency)} & Place Order`}
                  </button>
                )}
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
