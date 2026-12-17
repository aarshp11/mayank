import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Upload,
  Eye,
  Mail
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/currencies';
import { CustomCakeConfig } from '../types';

interface CakeSizeOption {
  id: string;
  name: string;
  serves: string;
  basePriceINR: number;
  badge?: string;
}

const SIZES: CakeSizeOption[] = [
  { id: 'bento-350g', name: 'Bento Mini', serves: '350g · 1-2 people', basePriceINR: 699, badge: 'VIRAL' },
  { id: 'standard-500g', name: 'Half Kilo', serves: '500g · 4-6 people', basePriceINR: 1199 },
  { id: 'signature-1kg', name: 'Full Kilo', serves: '1kg · 8-10 people', basePriceINR: 1799, badge: 'MOST POPULAR' },
  { id: 'party-1.5kg', name: 'Party Size', serves: '1.5kg · 12-15 people', basePriceINR: 2399 },
  { id: 'tier-2kg', name: '2-Tier Showstopper', serves: '2kg · 18-22 people', basePriceINR: 3199 },
];

const FLAVOURS = [
  { id: 'belgian-dark', name: '70% Valrhona Dark Truffle', extraPrice: 0, desc: 'Decadent, rich, and intense' },
  { id: 'wild-strawberry', name: 'Wild Strawberry & Cream', extraPrice: 100, desc: 'Fresh berry compote & chantilly' },
  { id: 'lotus-biscoff', name: 'Lotus Biscoff Meltdown', extraPrice: 150, desc: 'Caramelized speculoos crunch' },
  { id: 'vanilla-bean', name: 'Madagascar Vanilla Buttercream', extraPrice: 0, desc: 'Pure sweet aromatic vanilla' },
  { id: 'red-velvet', name: 'Red Velvet Silk & Cream Cheese', extraPrice: 100, desc: 'Classic velvety crumb' },
  { id: 'matcha-pistachio', name: 'Ceremonial Matcha & Pistachio', extraPrice: 200, desc: 'Earthier Japanese profile' },
];

const DESIGN_STYLES = [
  { 
    id: 'vintage-lambeth', 
    name: 'Vintage Lambeth Frills', 
    desc: 'Intricate Victorian piping, shell borders, and opulent swags',
    colorPreview: '#FCE7F3'
  },
  { 
    id: 'korean-minimal', 
    name: 'Korean Minimalist Chic', 
    desc: 'Clean pastel palette, sharp edges, and subtle lettering',
    colorPreview: '#FEF3C7'
  },
  { 
    id: 'comic-y2k', 
    name: 'Y2K Pop & Comic Outlines', 
    desc: 'Bold cel-shaded cartoon lines with high contrast',
    colorPreview: '#DBEAFE'
  },
  { 
    id: 'gothic-blackout', 
    name: 'Obsidian Gothic Blackout', 
    desc: 'Deep black cacao frosting with dramatic obsidian ruffles',
    colorPreview: '#1E293B'
  },
  { 
    id: 'buttercream-bows', 
    name: 'Ribbons & Buttercream Bows', 
    desc: 'Hand-piped satin-look bows and pearlescent touches',
    colorPreview: '#FCE7F3'
  },
];

const BASE_COLORS = [
  { name: 'Vintage Pink', hex: '#F9A8D4' },
  { name: 'Baby Blue', hex: '#93C5FD' },
  { name: 'Butter Yellow', hex: '#FDE047' },
  { name: 'Pure Chalk White', hex: '#FFFFFF' },
  { name: 'Matcha Green', hex: '#86EFAC' },
  { name: 'Lilac Dream', hex: '#D8B4FE' },
  { name: 'Jet Black', hex: '#18181B' },
];

const PIPING_COLORS = [
  { name: 'Cherry Red', hex: '#E11D48' },
  { name: 'Cobalt Blue', hex: '#2563EB' },
  { name: 'Baby Pink', hex: '#F472B6' },
  { name: 'Obsidian Black', hex: '#000000' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Butter Cream', hex: '#FEF08A' },
];

const TOPPERS = [
  { id: 'cherries', name: 'Stem-on Maraschino Cherries', price: 100, emoji: '🍒' },
  { id: 'pearls', name: 'Edible Silver & White Pearls', price: 80, emoji: '🦪' },
  { id: 'disco-ball', name: 'Mini Mirror Disco Ball', price: 150, emoji: '🪩' },
  { id: 'sugar-bows', name: 'Hand-piped 3D Sugar Bows', price: 120, emoji: '🎀' },
  { id: 'glitter-dust', name: 'Holographic Edible Glitter Mist', price: 90, emoji: '✨' },
  { id: 'vintage-candles', name: '6x Spiral Pastel Candles', price: 150, emoji: '🕯️' },
];

export const CustomCakeBuilder: React.FC = () => {
  const {
    isCustomBuilderOpen,
    setIsCustomBuilderOpen,
    currency,
    openEnquiryModal,
    selectedCountry
  } = useStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSize, setSelectedSize] = useState(SIZES[2]); // 1kg
  const [selectedFlavour, setSelectedFlavour] = useState(FLAVOURS[0]);
  const [selectedStyle, setSelectedStyle] = useState(DESIGN_STYLES[0]);
  const [baseColor, setBaseColor] = useState(BASE_COLORS[0]);
  const [pipingColor, setPipingColor] = useState(PIPING_COLORS[0]);
  const [customMessage, setCustomMessage] = useState('happy birthday loser');
  const [selectedTopper, setSelectedTopper] = useState(TOPPERS[0]);
  const [referenceFileName, setReferenceFileName] = useState<string | null>(null);
  
  // Delivery details
  const [pincode, setPincode] = useState(selectedCountry.samplePincode);
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [deliveryTime, setDeliveryTime] = useState('4:00 PM - 7:00 PM (Evening Slot)');

  if (!isCustomBuilderOpen) return null;

  // Calculate total price
  const calculatedPriceINR = selectedSize.basePriceINR + 
    selectedFlavour.extraPrice + 
    selectedTopper.price;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReferenceFileName(e.target.files[0].name);
    }
  };

  const handleFinishAndEnquire = () => {
    const config: CustomCakeConfig = {
      size: selectedSize.name,
      flavour: selectedFlavour.name,
      designStyle: selectedStyle.name,
      baseColor: baseColor.name,
      pipingColor: pipingColor.name,
      customMessage: customMessage || 'No text',
      topper: selectedTopper.name,
      referenceImageName: referenceFileName || undefined,
      pincode,
      deliveryDate,
      deliveryTime,
      calculatedPriceINR,
    };

    const summaryNotes = [
      `Custom Cake Studio Enquiry:`,
      `- Size: ${config.size} (${selectedSize.serves})`,
      `- Flavour: ${config.flavour}`,
      `- Design Style: ${config.designStyle}`,
      `- Palette: ${config.pipingColor} piping on ${config.baseColor} base`,
      `- Piped Message: "${config.customMessage}"`,
      `- Topper: ${config.topper}`,
      config.referenceImageName ? `- Reference Photo: ${config.referenceImageName}` : '',
      `- Target Date & Window: ${config.deliveryDate} (${config.deliveryTime})`,
      `- Postal Code: ${config.pincode}`,
      `- Estimated Reference Quote: ${formatPrice(calculatedPriceINR, currency)}`,
    ]
      .filter(Boolean)
      .join('\n');

    setIsCustomBuilderOpen(false);
    openEnquiryModal({
      subject: `Custom Cake Enquiry: ${selectedStyle.name} (${selectedSize.name})`,
      itemName: `Custom ${selectedStyle.name} Cake`,
      size: selectedSize.name,
      flavour: selectedFlavour.name,
      customMessage: config.customMessage,
      estimatedPrice: formatPrice(calculatedPriceINR, currency),
      notes: summaryNotes,
      customConfig: config,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF8F5] w-full max-w-5xl rounded-none sm:rounded-3xl shadow-2xl border border-[#EAE4DC] flex flex-col h-full sm:h-auto sm:max-h-[92vh] overflow-hidden my-auto animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#EAE4DC] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#FAF0F4] text-[#E93B81] flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-black text-xl text-[#1A1615] uppercase tracking-tight">
                Custom Cake Design Studio
              </h2>
              <p className="text-xs text-neutral-500 font-medium">
                Step {currentStep} of 7: {
                  currentStep === 1 ? 'Select Cake Size' :
                  currentStep === 2 ? 'Choose Flavour' :
                  currentStep === 3 ? 'Aesthetic Design' :
                  currentStep === 4 ? 'Colors & Piped Message' :
                  currentStep === 5 ? 'Toppers & Reference Photo' :
                  currentStep === 6 ? 'Delivery Slot' : 'Final Preview'
                }
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-neutral-100 rounded-full text-xs font-mono font-bold">
              <span>Total:</span>
              <span className="text-[#E93B81]">{formatPrice(calculatedPriceINR, currency)}</span>
            </div>
            <button
              onClick={() => setIsCustomBuilderOpen(false)}
              aria-label="Close Custom Cake Studio"
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-500 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Stepper Bar */}
        <div className="bg-neutral-100 h-1.5 w-full flex">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <div
              key={step}
              className={`flex-1 h-full transition-all duration-300 ${
                step <= currentStep ? 'bg-[#E93B81]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          
          {/* Interactive Live Visual Preview (Left on desktop) */}
          <div className="lg:col-span-5 bg-[#F2EDE4] p-6 flex flex-col justify-between items-center border-b lg:border-b-0 lg:border-r border-[#EAE4DC]">
            <div className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-500 mb-4">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-[#E93B81]" />
                Live Studio Canvas
              </span>
              <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-neutral-200">
                {selectedSize.name}
              </span>
            </div>

            {/* Interactive Visual Cake Preview Graphic */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 my-3 sm:my-4 flex items-center justify-center shrink-0">
              
              {/* Outer Cake Plate */}
              <div className="absolute inset-0 rounded-full bg-white shadow-2xl border-4 border-[#EAE4DC]/80 flex items-center justify-center">
                
                {/* Outer Piping Frill Border */}
                <div 
                  className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border-8 border-dashed flex items-center justify-center transition-colors duration-300 shadow-inner"
                  style={{ borderColor: pipingColor.hex }}
                >
                  {/* Cake Base Surface */}
                  <div 
                    className="w-40 h-40 sm:w-52 sm:h-52 rounded-full shadow-lg flex flex-col items-center justify-center p-4 text-center transition-colors duration-300 relative overflow-hidden"
                    style={{ backgroundColor: baseColor.hex }}
                  >
                    {/* Subtle Sheen / Shadow */}
                    <div className="absolute inset-0 bg-radial from-white/30 via-transparent to-black/15 pointer-events-none"></div>

                    {/* Topper Element */}
                    <div className="text-2xl mb-1 z-10 animate-pulse">
                      {selectedTopper.emoji}
                    </div>

                    {/* Live Piped Message text */}
                    <div 
                      className="font-display font-black text-xs sm:text-sm uppercase tracking-wider z-10 break-words max-w-[140px] drop-shadow-sm leading-tight"
                      style={{ color: pipingColor.hex }}
                    >
                      {customMessage ? `"${customMessage}"` : '"Happy Birthday"'}
                    </div>

                    <div className="text-[9px] font-mono mt-1 opacity-70 z-10 font-bold" style={{ color: pipingColor.hex }}>
                      • {selectedFlavour.name.split(' ')[0]} •
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Live Spec Summary Card */}
            <div className="w-full bg-white/90 backdrop-blur-sm rounded-2xl p-3.5 border border-neutral-200 text-xs space-y-1 mt-4">
              <div className="flex justify-between">
                <span className="text-neutral-500">Style:</span>
                <span className="font-bold text-neutral-800">{selectedStyle.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Flavour:</span>
                <span className="font-bold text-neutral-800">{selectedFlavour.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Piping & Base:</span>
                <span className="font-bold text-neutral-800">{pipingColor.name} on {baseColor.name}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-neutral-100 font-bold">
                <span className="text-neutral-800">Current Price:</span>
                <span className="text-[#E93B81]">{formatPrice(calculatedPriceINR, currency)}</span>
              </div>
            </div>
          </div>

          {/* Stepper Interactive Options (Right on desktop) */}
          <div className="lg:col-span-7 p-6 space-y-6">
            
            {/* STEP 1: SIZE */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1A1615]">
                    Step 1: Choose Cake Size
                  </h3>
                  <p className="text-xs text-neutral-500">
                    From intimate Korean mini bentos to multi-tier party centerpieces.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {SIZES.map((size) => (
                    <div
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                        selectedSize.id === size.id
                          ? 'border-[#1A1615] bg-white shadow-md'
                          : 'border-[#EAE4DC] hover:border-neutral-300 bg-white/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          selectedSize.id === size.id ? 'border-[#E93B81] bg-[#E93B81] text-white' : 'border-neutral-300'
                        }`}>
                          {selectedSize.id === size.id && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-neutral-900">{size.name}</span>
                            {size.badge && (
                              <span className="px-2 py-0.5 bg-[#FAF0F4] text-[#E93B81] text-[10px] font-black uppercase rounded-full">
                                {size.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-neutral-500">{size.serves}</p>
                        </div>
                      </div>
                      <span className="font-extrabold text-sm text-neutral-900">
                        {formatPrice(size.basePriceINR, currency)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: FLAVOUR */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1A1615]">
                    Step 2: Choose Cake Flavour & Sponge
                  </h3>
                  <p className="text-xs text-neutral-500">
                    All baked fresh from scratch using 100% pure butter and imported chocolates.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FLAVOURS.map((flavour) => (
                    <div
                      key={flavour.id}
                      onClick={() => setSelectedFlavour(flavour)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        selectedFlavour.id === flavour.id
                          ? 'border-[#1A1615] bg-white shadow-md'
                          : 'border-[#EAE4DC] hover:border-neutral-300 bg-white/50'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-neutral-900">{flavour.name}</span>
                          {selectedFlavour.id === flavour.id && (
                            <Check className="w-4 h-4 text-[#E93B81]" />
                          )}
                        </div>
                        <p className="text-xs text-neutral-500 mt-1">{flavour.desc}</p>
                      </div>
                      <div className="mt-3 text-xs font-bold text-[#E93B81]">
                        {flavour.extraPrice > 0 ? `+${formatPrice(flavour.extraPrice, currency)}` : 'Included'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: DESIGN STYLE */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1A1615]">
                    Step 3: Choose Visual Aesthetic
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Hand-piped by our master pastry artists to mirror your chosen vibe.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {DESIGN_STYLES.map((style) => (
                    <div
                      key={style.id}
                      onClick={() => setSelectedStyle(style)}
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                        selectedStyle.id === style.id
                          ? 'border-[#1A1615] bg-white shadow-md'
                          : 'border-[#EAE4DC] hover:border-neutral-300 bg-white/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl border border-neutral-300 flex items-center justify-center font-bold text-xs"
                          style={{ backgroundColor: style.colorPreview }}
                        >
                          🍰
                        </div>
                        <div>
                          <span className="font-bold text-sm text-neutral-900">{style.name}</span>
                          <p className="text-xs text-neutral-500">{style.desc}</p>
                        </div>
                      </div>
                      {selectedStyle.id === style.id && (
                        <div className="w-6 h-6 rounded-full bg-[#E93B81] text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: COLORS & MESSAGE */}
            {currentStep === 4 && (
              <div className="space-y-5 animate-in fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1A1615]">
                    Step 4: Piped Text & Color Palette
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Watch the live canvas update automatically as you select colors and type!
                  </p>
                </div>

                {/* Base Color Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                    Cake Surface Color: <span className="text-[#1A1615] font-extrabold">{baseColor.name}</span>
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {BASE_COLORS.map((col) => (
                      <button
                        key={col.name}
                        onClick={() => setBaseColor(col)}
                        className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center ${
                          baseColor.name === col.name ? 'border-[#1A1615] scale-110 shadow-md ring-2 ring-[#E93B81]' : 'border-neutral-300'
                        }`}
                        style={{ backgroundColor: col.hex }}
                        title={col.name}
                      >
                        {baseColor.name === col.name && (
                          <Check className={`w-4 h-4 ${col.name === 'Jet Black' ? 'text-white' : 'text-neutral-900'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Piping Color Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                    Piping & Lettering Color: <span className="text-[#1A1615] font-extrabold">{pipingColor.name}</span>
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {PIPING_COLORS.map((col) => (
                      <button
                        key={col.name}
                        onClick={() => setPipingColor(col)}
                        className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center ${
                          pipingColor.name === col.name ? 'border-[#1A1615] scale-110 shadow-md ring-2 ring-[#E93B81]' : 'border-neutral-300'
                        }`}
                        style={{ backgroundColor: col.hex }}
                        title={col.name}
                      >
                        {pipingColor.name === col.name && (
                          <Check className={`w-4 h-4 ${col.name === 'Obsidian Black' ? 'text-white' : 'text-neutral-900'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Message Input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    Custom Cake Message (Up to 30 characters):
                  </label>
                  <input
                    type="text"
                    maxLength={30}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="e.g. happy birthday loser, 25 & fine, lover girl"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white font-semibold text-base sm:text-sm focus:outline-none focus:border-[#E93B81] shadow-inner"
                  />
                  <div className="flex items-center justify-between mt-1 text-[11px] text-neutral-400">
                    <span>Preset inspo: "certified lover girl", "no thoughts head empty", "25 & crying"</span>
                    <span>{customMessage.length}/30</span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: TOPPERS & REFERENCE IMAGE */}
            {currentStep === 5 && (
              <div className="space-y-5 animate-in fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1A1615]">
                    Step 5: Aesthetic Toppers & Reference Photo
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Elevate the visual drama with signature decor pieces.
                  </p>
                </div>

                {/* Toppers Grid */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                    Select Topper:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {TOPPERS.map((top) => (
                      <div
                        key={top.id}
                        onClick={() => setSelectedTopper(top)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer text-center ${
                          selectedTopper.id === top.id
                            ? 'border-[#1A1615] bg-white shadow-md'
                            : 'border-[#EAE4DC] hover:border-neutral-300 bg-white/50'
                        }`}
                      >
                        <span className="text-2xl block mb-1">{top.emoji}</span>
                        <p className="text-xs font-bold text-neutral-900 line-clamp-1">{top.name}</p>
                        <span className="text-[11px] text-[#E93B81] font-bold">
                          +{formatPrice(top.price, currency)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* File Upload Reference Image */}
                <div className="pt-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    Upload Inspiration Photo (Optional):
                  </label>
                  <div className="border-2 border-dashed border-neutral-300 rounded-2xl p-5 text-center bg-white/60 hover:bg-white transition-colors cursor-pointer relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-1.5" />
                    <p className="text-xs font-semibold text-neutral-700">
                      {referenceFileName ? `Uploaded: ${referenceFileName}` : 'Drop a screenshot from TikTok, Instagram or Pinterest'}
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">PNG, JPG up to 10MB</p>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: DELIVERY DETAILS */}
            {currentStep === 6 && (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1A1615]">
                    Step 6: Delivery Date & Logistics Slot
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Temperature-controlled chilled vans ensure flawless buttercream arrival.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Delivery Postal Code ({selectedCountry.name}):
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="flex-1 px-4 py-2.5 rounded-xl border border-neutral-300 text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                      />
                      <span className="px-3 py-2 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-1 border border-emerald-200">
                        <Check className="w-3.5 h-3.5" /> Chilled Transit Available
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Choose Celebration Date:
                    </label>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Preferred Time Slot:
                    </label>
                    <select
                      value={deliveryTime}
                      onChange={(e) => setDeliveryTime(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-base sm:text-sm font-semibold focus:outline-none focus:border-[#E93B81] bg-white"
                    >
                      <option>10:00 AM - 1:00 PM (Morning Slot)</option>
                      <option>1:00 PM - 4:00 PM (Afternoon Slot)</option>
                      <option>4:00 PM - 7:00 PM (Evening Party Slot)</option>
                      <option>7:00 PM - 10:00 PM (Night Owls / Dinner Slot)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 7: PREVIEW & CONFIRMATION */}
            {currentStep === 7 && (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1A1615]">
                    Step 7: Final Review & Price
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Your one-of-a-kind custom creation is ready to be baked.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-neutral-200 space-y-3">
                  <div className="flex justify-between pb-3 border-b border-neutral-100">
                    <div>
                      <h4 className="font-display font-extrabold text-base text-[#1A1615]">
                        Custom {selectedStyle.name} Cake
                      </h4>
                      <p className="text-xs text-neutral-500">
                        {selectedSize.name} · {selectedFlavour.name}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-base text-[#1A1615]">
                      {formatPrice(calculatedPriceINR, currency)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-neutral-600">
                    <div>
                      <span className="text-neutral-400 block">Message:</span>
                      <span className="font-bold text-[#E93B81]">"{customMessage}"</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 block">Colors:</span>
                      <span className="font-semibold">{pipingColor.name} on {baseColor.name}</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 block">Topper:</span>
                      <span className="font-semibold">{selectedTopper.name}</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 block">Delivery:</span>
                      <span className="font-semibold">{deliveryDate} ({deliveryTime.split(' ')[0]})</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-[#FAF0F4] rounded-2xl border border-[#F7D8E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-neutral-600 uppercase">Estimated Quote:</span>
                    <p className="font-display font-black text-2xl text-[#E93B81] tabular-nums">
                      {formatPrice(calculatedPriceINR, currency)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleFinishAndEnquire}
                    className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Request This Cake via Email</span>
                  </button>
                </div>
              </div>
            )}

            {/* Stepper Bottom Controls */}
            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
              {currentStep > 1 ? (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-4 py-2.5 min-h-[44px] border border-neutral-300 rounded-full text-xs font-bold uppercase tracking-wider text-neutral-700 hover:bg-neutral-100 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <div></div>
              )}

              {currentStep < 7 ? (
                <button
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="px-6 py-2.5 min-h-[44px] bg-[#1A1615] hover:bg-[#E93B81] text-white rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : null}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
