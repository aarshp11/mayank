import React, { useState } from 'react';
import { 
  X, 
  Clock, 
  CheckCircle, 
  Truck, 
  Package, 
  Search, 
  Phone, 
  MapPin,
  Sparkles,
  ChefHat
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';
import { OrderStatus } from '../types';

export const OrderTrackingModal: React.FC = () => {
  const { 
    isTrackingOpen, 
    setIsTrackingOpen, 
    orders, 
    activeTrackedOrder, 
    setActiveTrackedOrder, 
    currency 
  } = useStore();

  const [searchOrderNumber, setSearchOrderNumber] = useState('');
  const [lookupError, setLookupError] = useState<string | null>(null);

  if (!isTrackingOpen) return null;

  const currentOrder = activeTrackedOrder || orders[0];

  const handleSearchOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchOrderNumber.trim()) return;
    const found = orders.find(
      o => o.orderNumber.toLowerCase() === searchOrderNumber.trim().toLowerCase()
    );
    if (found) {
      setActiveTrackedOrder(found);
      setLookupError(null);
    } else {
      setLookupError(`Order #${searchOrderNumber} not found. Try sample CC-94821.`);
    }
  };

  const getStepNumber = (status: OrderStatus) => {
    switch (status) {
      case 'confirmed': return 1;
      case 'baking': return 2;
      case 'packing': return 3;
      case 'out-for-delivery': return 4;
      case 'delivered': return 5;
    }
  };

  const currentStep = currentOrder ? getStepNumber(currentOrder.delivery.status) : 4;

  const steps = [
    { title: 'Order Confirmed', desc: 'Recipe queued with our pastry team', icon: CheckCircle },
    { title: 'Master Baking & Piping', desc: 'Fresh sponge baking & Victorian piping', icon: ChefHat },
    { title: 'Aesthetic Packing', desc: 'Chilled box, ribbons & dry ice pack', icon: Package },
    { title: 'Out for Express Delivery', desc: 'In temperature-controlled chilled van', icon: Truck },
    { title: 'Celebration Ready', desc: 'Handed over to recipient with care', icon: Sparkles },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6 overflow-y-auto">
      <div className="bg-[#FAF8F5] rounded-none sm:rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#EAE4DC] flex flex-col h-full sm:h-auto sm:max-h-[92vh] my-auto animate-in zoom-in-95">
        
        {/* Header */}
        <div className="p-5 border-b border-[#EAE4DC] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#FAF0F4] text-[#E93B81] flex items-center justify-center text-sm font-bold">
              🍰
            </span>
            <div>
              <h2 className="font-display font-black text-xl text-[#1A1615] uppercase tracking-tight">
                Live Cake Tracker
              </h2>
              <p className="text-xs text-neutral-500 font-medium">
                Real-time temperature and transit telemetry
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsTrackingOpen(false)}
            aria-label="Close order tracker"
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Number Lookup Form */}
        <div className="p-4 bg-neutral-100 border-b border-neutral-200">
          <form onSubmit={handleSearchOrder} className="flex gap-2">
            <input
              type="text"
              placeholder="Enter Order # (e.g. CC-94821)"
              value={searchOrderNumber}
              onChange={(e) => setSearchOrderNumber(e.target.value)}
              className="flex-1 px-3.5 py-2.5 text-base sm:text-xs rounded-xl border border-neutral-300 bg-white font-semibold focus:outline-none focus:border-[#E93B81]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 min-h-[44px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-xl text-xs font-bold uppercase transition-colors cursor-pointer"
            >
              Track
            </button>
          </form>
          {lookupError && (
            <p className="text-xs text-red-500 mt-1 font-semibold">{lookupError}</p>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          {currentOrder ? (
            <>
              {/* Top Banner */}
              <div className="bg-[#1A1615] text-white p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                <div>
                  <span className="px-2.5 py-0.5 bg-[#E93B81] text-white text-[10px] font-black uppercase rounded-full">
                    {currentOrder.delivery.status.replace('-', ' ').toUpperCase()}
                  </span>
                  <h3 className="font-display font-black text-2xl mt-1 uppercase">
                    YOUR CAKE IS ON THE WAY 🍰
                  </h3>
                  <p className="text-xs text-neutral-300">
                    Order #{currentOrder.orderNumber} · Scheduled for {currentOrder.delivery.timeSlot}
                  </p>
                </div>
                <div className="bg-neutral-800/80 px-4 py-3 rounded-2xl text-center border border-neutral-700 min-w-[120px]">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block">ETA</span>
                  <span className="font-mono font-black text-base text-[#E93B81]">
                    {currentOrder.delivery.estimatedTime}
                  </span>
                </div>
              </div>

              {/* 5-Stage Timeline */}
              <div className="bg-white rounded-3xl p-5 border border-neutral-200 space-y-4 shadow-sm">
                <h4 className="text-xs font-black uppercase tracking-wider text-neutral-400">
                  Preparation & Journey Timeline
                </h4>

                <div className="space-y-4 relative pl-2">
                  {steps.map((s, index) => {
                    const stepIdx = index + 1;
                    const isCompleted = stepIdx <= currentStep;
                    const isCurrent = stepIdx === currentStep;

                    return (
                      <div key={s.title} className="flex items-start gap-3.5 relative">
                        {/* Connecting vertical line */}
                        {index < steps.length - 1 && (
                          <div 
                            className={`absolute left-4 top-7 w-0.5 h-8 ${
                              stepIdx < currentStep ? 'bg-[#E93B81]' : 'bg-neutral-200'
                            }`}
                          />
                        )}

                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                          isCompleted
                            ? 'bg-[#E93B81] text-white shadow-sm'
                            : 'bg-neutral-100 text-neutral-400 border border-neutral-300'
                        }`}>
                          <s.icon className="w-4 h-4" />
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h5 className={`text-sm font-bold ${isCurrent ? 'text-[#E93B81]' : 'text-neutral-800'}`}>
                              {s.title}
                            </h5>
                            {isCurrent && (
                              <span className="px-2 py-0.2 bg-[#FAF0F4] text-[#E93B81] text-[9px] font-black uppercase rounded-full animate-pulse">
                                Live
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-neutral-500 mt-0.5">{s.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Courier & Recipient Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-neutral-200 space-y-1 text-xs">
                  <span className="text-[10px] font-bold uppercase text-neutral-400">Delivery Hero</span>
                  <p className="font-bold text-neutral-900">{currentOrder.delivery.courierName}</p>
                  <p className="text-neutral-500">Chilled Cold-Chain Vehicle #CC-VAN-12</p>
                  <a
                    href={`tel:${currentOrder.delivery.courierPhone}`}
                    className="inline-flex items-center gap-1 text-[#E93B81] font-bold pt-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Courier</span>
                  </a>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-neutral-200 space-y-1 text-xs">
                  <span className="text-[10px] font-bold uppercase text-neutral-400">Destination</span>
                  <p className="font-bold text-neutral-900">{currentOrder.customer.name}</p>
                  <p className="text-neutral-500 truncate">{currentOrder.customer.address}</p>
                  <p className="text-neutral-500">{currentOrder.customer.city}, {currentOrder.customer.pincode}</p>
                </div>
              </div>

              {/* Items in order */}
              <div className="bg-white p-4 rounded-2xl border border-neutral-200 text-xs space-y-2">
                <span className="text-[10px] font-bold uppercase text-neutral-400 block">Package Contents</span>
                {currentOrder.items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between py-1 border-b border-neutral-100 last:border-0">
                    <div>
                      <span className="font-bold text-neutral-800">{it.name}</span>
                      <span className="text-neutral-500 text-[11px] block">{it.size} · {it.flavour}</span>
                    </div>
                    <span className="font-mono font-bold text-neutral-800">
                      {formatPrice(it.priceINR, currency)}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-sm text-neutral-500">No active orders placed yet.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
