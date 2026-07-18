import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Sparkles, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  Package, 
  Truck, 
  Sliders, 
  RefreshCw, 
  Compass, 
  HeartHandshake, 
  User, 
  Calendar, 
  DollarSign,
  AlertCircle
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// High-fidelity tracking stages matching the organic/traditional atelier theme
interface StatusStage {
  key: string;
  label: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  duration: string;
}

const TRACKING_STAGES: StatusStage[] = [
  {
    key: 'pending',
    label: 'Thread Selection & Organic Weaving',
    subtitle: 'Atelier Sourcing',
    description: 'We organic-source natural flax linen and hypoallergenic GOTS-certified cotton. Every thread is chemically tested and inspected for infant skin compatibility.',
    icon: <Compass className="w-5 h-5" />,
    duration: 'Day 1'
  },
  {
    key: 'drafting',
    label: 'Bespoke Sizing & Pattern Drafting',
    subtitle: 'Master Cutting',
    description: 'Atelier master cutters manually draft pattern shapes on organic block sheets based on your child\'s custom sleeve and length requests.',
    icon: <RefreshCw className="w-5 h-5" />,
    duration: 'Day 2'
  },
  {
    key: 'tailoring',
    label: 'Hand-Loom Sewing & Tailoring',
    subtitle: 'Artisan Atelier',
    description: 'Our artisan mothers carefully stitch and line the fabric, sewing premium coconut-husk or organic wooden buttons onto cuffs.',
    icon: <HeartHandshake className="w-5 h-5" />,
    duration: 'Day 3-4'
  },
  {
    key: 'decorating',
    label: 'Gota Patti & Traditional Block Print',
    subtitle: 'Heirloom Handcraft',
    description: 'Gold ribbons, hand-hammered block prints with natural vegetable dyes, or silk-thread floral roses are meticulously hand-embroidered into the collar.',
    icon: <Sparkles className="w-5 h-5" />,
    duration: 'Day 5-6'
  },
  {
    key: 'packaging',
    label: 'Pinewood Box Gifting & Press',
    subtitle: 'Luxury Packaging',
    description: 'The garment is steam-pressed, sanitarily prepared, layered in soft crepe paper, and cradled in our signature pinewood gift chest with a customized calligraphed letter.',
    icon: <Package className="w-5 h-5" />,
    duration: 'Day 7'
  },
  {
    key: 'shipped',
    label: 'Dispatched with Premium Courier',
    subtitle: 'En Route to Nest',
    description: 'Handed over to our reliable premium courier (Trax or TCS Express) with premium tracking. Your delivery is fully insured.',
    icon: <Truck className="w-5 h-5" />,
    duration: 'Day 8'
  },
  {
    key: 'delivered',
    label: 'Delivered & Arrived in Nest',
    subtitle: 'Magical Wear',
    description: 'The heirloom attire has successfully arrived in your nest. Ready to keep your little bird comfortable and glowing on special occasions.',
    icon: <CheckCircle2 className="w-5 h-5" />,
    duration: 'Delivered'
  }
];

export default function OrderStatusTracker() {
  const [searchRef, setSearchRef] = useState('');
  const [searchPhone, setSearchPhone] = useState('');
  
  // Tracked order details
  const [searched, setSearched] = useState(false);
  const [matchedOrder, setMatchedOrder] = useState<any | null>(null);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [simulationMode, setSimulationMode] = useState(false);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  // Load recent orders from localStorage
  useEffect(() => {
    const ordersStr = localStorage.getItem('little_birdss_woo_orders');
    if (ordersStr) {
      try {
        const parsed = JSON.parse(ordersStr);
        setRecentOrders(parsed.slice(0, 5));
      } catch (err) {}
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchRef.trim()) return;

    const refUpper = searchRef.trim().toUpperCase();
    const phoneClean = searchPhone.replace(/[^0-9]/g, '');

    // 1. Search in localStorage orders
    const ordersStr = localStorage.getItem('little_birdss_woo_orders');
    let found: any = null;

    if (ordersStr) {
      try {
        const orders = JSON.parse(ordersStr);
        found = orders.find((o: any) => {
          const matchId = o.id.toUpperCase() === refUpper;
          const matchPhone = !phoneClean || (o.phone && o.phone.replace(/[^0-9]/g, '').includes(phoneClean));
          return matchId && matchPhone;
        });
      } catch (err) {}
    }

    if (found) {
      setMatchedOrder(found);
      
      // Determine the initial stage based on saved order status
      let stageIdx = 0;
      if (found.status === 'processing') stageIdx = 2; // hand-loom tailoring
      else if (found.status === 'completed') stageIdx = 5; // shipped
      else if (found.status === 'delivered') stageIdx = 6; // delivered
      else if (found.status === 'pending') stageIdx = 0; // pending sourcing
      
      setCurrentStageIndex(stageIdx);
    } else {
      // 2. Mock Order Generator to ensure they always see a high-fidelity experience
      const mockOrder = {
        id: refUpper,
        customerName: 'Premium Nest Guest',
        phone: searchPhone || '03xxxxxxxxx',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString(), // 3 days ago
        total: 8250,
        status: 'processing',
        items: 'Floral Motif Lawn Kurta Set (2-3Y), Pastel Chanderi Anarkali (1-2Y)',
        isMock: true
      };
      setMatchedOrder(mockOrder);
      setCurrentStageIndex(3); // Default mock to stage 3: Gota Patti Accent embroidery
    }

    setSearched(true);
  };

  const selectQuickOrder = (id: string, phone: string = '') => {
    setSearchRef(id);
    setSearchPhone(phone);
    // Submit search instantly
    setTimeout(() => {
      const ordersStr = localStorage.getItem('little_birdss_woo_orders');
      let found: any = null;
      if (ordersStr) {
        try {
          const orders = JSON.parse(ordersStr);
          found = orders.find((o: any) => o.id.toUpperCase() === id.toUpperCase());
        } catch (err) {}
      }
      if (found) {
        setMatchedOrder(found);
        let stageIdx = 0;
        if (found.status === 'processing') stageIdx = 2;
        else if (found.status === 'completed') stageIdx = 5;
        else if (found.status === 'delivered') stageIdx = 6;
        setCurrentStageIndex(stageIdx);
      } else {
        // Fallback mock
        setMatchedOrder({
          id: id.toUpperCase(),
          customerName: found?.customerName || 'Premium Nest Guest',
          phone: phone || '03xxxxxxxxx',
          date: new Date().toLocaleDateString(),
          total: 5800,
          status: 'pending',
          items: 'Pure Organic Flax Linen Frock (12-18M)',
          isMock: true
        });
        setCurrentStageIndex(0);
      }
      setSearched(true);
    }, 50);
  };

  const handleResetSearch = () => {
    setSearchRef('');
    setSearchPhone('');
    setSearched(false);
    setMatchedOrder(null);
    setCurrentStageIndex(0);
    setSimulationMode(false);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F7] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="text-center space-y-4 max-w-xl mx-auto animate-fade-in">
          <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-semibold bg-[#FFF0EE] px-4 py-1.5 rounded-full border border-[#F5E1DF]">
            Real-Time Craft Tracker
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wide text-[#38201E]">
            Follow Your Heirloom's Stitch
          </h1>
          <p className="text-xs sm:text-sm text-[#6B514F] font-sans leading-relaxed max-w-md mx-auto font-light">
            Every Little Birdss dress undergoes rigorous manual cutting, stitching, and Gota embellishment. Input your order reference below to track our master weavers.
          </p>
        </div>

        {/* SEARCH BAR & QUICK ACCESS CODES */}
        {!searched ? (
          <ScrollReveal direction="up" className="space-y-6">
            <form onSubmit={handleSearch} className="bg-white border border-[#F5E1DF] p-6 sm:p-8 rounded-[32px] shadow-sm space-y-6 max-w-2xl mx-auto">
              <h3 className="font-serif text-lg text-[#38201E] border-b border-[#F5E1DF]/50 pb-3 font-normal">
                Retrieve Your Order Record
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Order Reference */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Order Reference / Match ID <span className="text-[#E08B81]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={searchRef}
                      onChange={(e) => setSearchRef(e.target.value)}
                      placeholder="e.g. LBPK-123456"
                      className="w-full pl-11 pr-4 py-3 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full font-semibold uppercase tracking-wider placeholder:normal-case placeholder:font-normal"
                    />
                    <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#8C716F] stroke-[1.5]" />
                  </div>
                </div>

                {/* Alternate / Phone validation */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    WhatsApp Phone Number <span className="text-[#8C716F]/40">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    value={searchPhone}
                    onChange={(e) => setSearchPhone(e.target.value)}
                    placeholder="e.g. 03214567890"
                    className="w-full px-4 py-3 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs font-sans tracking-widest uppercase font-semibold transition-all duration-300 rounded-full shadow-lg shadow-[#E08B81]/15"
              >
                Track Live Artisan Progress
              </button>
            </form>

            {/* Quick-Access Simulated List for local testing / demo */}
            {recentOrders.length > 0 && (
              <div className="max-w-2xl mx-auto space-y-3">
                <p className="text-[10px] font-sans uppercase tracking-widest text-[#8C716F] font-semibold text-center">
                  ✨ Quick Click Your Recent Orders
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {recentOrders.map((order) => (
                    <button
                      key={order.id}
                      onClick={() => selectQuickOrder(order.id, order.phone)}
                      className="px-4 py-2 bg-white border border-[#F5E1DF] hover:border-[#E08B81] text-[#38201E] text-xs font-sans rounded-full shadow-sm hover:shadow transition-all duration-300 flex items-center space-x-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span className="font-mono font-semibold">{order.id}</span>
                      <span className="text-[10px] text-[#8C716F]">({order.customerName.split(' ')[0]})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Helper Alert card detailing what references work */}
            <div className="max-w-2xl mx-auto bg-[#FFF0EE]/55 border border-[#F5E1DF]/75 rounded-[24px] p-5 flex items-start gap-3 text-xs text-[#6B514F] leading-relaxed">
              <AlertCircle className="w-5 h-5 text-[#E08B81] shrink-0 stroke-[1.5]" />
              <div className="space-y-1">
                <p className="font-serif text-[#38201E] font-medium text-sm">Have a random reference or custom order code?</p>
                <p>
                  No problem! Type <strong>any reference number</strong> above. Since we manually verify bespoke measurements, our platform will dynamically simulate the live handcraft timeline stages to demonstrate our complete traditional Pakistani workshop process.
                </p>
              </div>
            </div>
          </ScrollReveal>
        ) : (
          /* ACTIVE TRACKER CARD DESIGN */
          <div className="space-y-10 animate-fade-in-up">
            
            {/* Top Stats Banner */}
            <div className="bg-white border border-[#F5E1DF] rounded-[32px] p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              <div className="space-y-1.5 pb-4 md:pb-0 md:border-r border-[#F5E1DF]/50">
                <span className="text-[9px] font-sans uppercase tracking-widest text-[#8C716F] block">Registered Order ID</span>
                <span className="font-mono text-[#E08B81] font-bold text-lg tracking-wider block">{matchedOrder.id}</span>
                {matchedOrder.isMock && (
                  <span className="inline-block text-[9px] font-sans uppercase text-[#C58B70] bg-[#FFF0EE] border border-[#F5E1DF]/80 px-2 py-0.5 rounded-full">
                    Artisan Sandbox Mode
                  </span>
                )}
              </div>

              <div className="space-y-1.5 pb-4 md:pb-0 md:border-r border-[#F5E1DF]/50 pl-0 md:pl-6">
                <span className="text-[9px] font-sans uppercase tracking-widest text-[#8C716F] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 stroke-[1.5]" /> Customer Name
                </span>
                <span className="font-serif text-[#38201E] font-medium text-base block">{matchedOrder.customerName}</span>
                <span className="text-xs text-[#8C716F] font-sans block truncate">{matchedOrder.phone}</span>
              </div>

              <div className="space-y-1.5 pb-4 md:pb-0 md:border-r border-[#F5E1DF]/50 pl-0 md:pl-6">
                <span className="text-[9px] font-sans uppercase tracking-widest text-[#8C716F] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 stroke-[1.5]" /> Order Date
                </span>
                <span className="font-sans text-[#38201E] text-xs font-semibold block">{matchedOrder.date}</span>
                <span className="text-[10px] text-[#8C716F] font-sans block">Atelier Queue: #{(parseInt(matchedOrder.id.replace(/[^0-9]/g, '')) % 45 + 1) || 12}</span>
              </div>

              <div className="space-y-1.5 pl-0 md:pl-6">
                <span className="text-[9px] font-sans uppercase tracking-widest text-[#8C716F] flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 stroke-[1.5]" /> Order Total
                </span>
                <span className="font-sans text-[#E08B81] text-lg font-bold block">Rs. {matchedOrder.total?.toLocaleString() || '---'}</span>
                <span className="text-[10px] text-[#8C716F] font-sans block">Cash on Delivery</span>
              </div>
            </div>

            {/* ORDER ITEMS CARD */}
            <div className="bg-[#FFF0EE]/30 border border-[#F5E1DF]/60 p-5 rounded-[24px] space-y-2">
              <h4 className="text-[10px] font-sans uppercase tracking-widest text-[#E08B81] font-bold">Ordered Bespoke Pieces:</h4>
              <p className="font-serif text-sm text-[#38201E] italic leading-relaxed">{matchedOrder.items}</p>
            </div>

            {/* ARTISAN SIMULATION PANEL */}
            <div className="bg-white border border-[#E08B81]/45 p-6 rounded-[28px] shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F5E1DF]/40 pb-4">
                <div className="space-y-1">
                  <h4 className="font-serif text-base text-[#38201E] font-semibold flex items-center gap-1.5">
                    <Sliders className="w-4.5 h-4.5 text-[#E08B81]" /> Simulated Workshop Controls
                  </h4>
                  <p className="text-[11px] text-[#8C716F] font-sans">
                    Tap any stage below to inspect the artisan details and simulate real-time updates!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSimulationMode(!simulationMode);
                    if (!simulationMode) {
                      // Fast forward stage index for dramatic effect
                      const interval = setInterval(() => {
                        setCurrentStageIndex((prev) => {
                          if (prev >= TRACKING_STAGES.length - 1) {
                            clearInterval(interval);
                            return prev;
                          }
                          return prev + 1;
                        });
                      }, 2000);
                    }
                  }}
                  className={`px-4.5 py-2.5 rounded-full text-[10px] font-sans tracking-widest uppercase font-semibold transition-all ${
                    simulationMode 
                      ? 'bg-[#E08B81] text-white' 
                      : 'border border-[#F5E1DF] text-[#6B514F] hover:border-[#E08B81] hover:text-[#E08B81]'
                  }`}
                >
                  {simulationMode ? '⚡ Animate Handcraft...' : '⚡ Simulate Full Stitching Loop'}
                </button>
              </div>

              {/* STAGE TABS SELECTOR (HORIZONTAL TIMELINE) */}
              <div className="flex overflow-x-auto pb-2 gap-1.5 scrollbar-thin">
                {TRACKING_STAGES.map((stage, idx) => {
                  const isActive = currentStageIndex === idx;
                  const isCompleted = idx < currentStageIndex;
                  return (
                    <button
                      key={stage.key}
                      onClick={() => setCurrentStageIndex(idx)}
                      className={`px-3 py-2.5 rounded-xl shrink-0 text-left transition-all duration-300 border focus:outline-none ${
                        isActive
                          ? 'bg-[#FFF0EE] border-[#E08B81] shadow-sm'
                          : isCompleted
                            ? 'bg-[#FFF8F7] border-[#F5E1DF] opacity-80'
                            : 'bg-white border-[#F5E1DF]/50 text-[#8C716F]/70'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <div className={`p-1.5 rounded-lg ${
                          isActive 
                            ? 'bg-[#E08B81] text-white' 
                            : isCompleted 
                              ? 'bg-emerald-500 text-white' 
                              : 'bg-gray-100 text-gray-400'
                        }`}>
                          {stage.icon}
                        </div>
                        <div>
                          <p className="text-[10px] font-mono leading-none text-[#8C716F]">{stage.duration}</p>
                          <p className={`text-[11px] font-sans font-medium mt-1 ${isActive ? 'text-[#38201E]' : 'text-[#8C716F]'}`}>
                            {stage.subtitle}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DETAILED ACTIVE STAGE CARD */}
            <div className="bg-[#FFF8F7] border border-[#F5E1DF] p-8 rounded-[36px] grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative overflow-hidden shadow-sm">
              
              {/* Golden circular blur accent behind the card */}
              <div className="absolute -right-24 -bottom-24 w-64 h-64 bg-[#F1A499]/15 rounded-full filter blur-3xl -z-10" />

              {/* Left Column: Visual Icon Sphere with Stitched effect */}
              <div className="md:col-span-4 flex flex-col items-center justify-center text-center p-6 bg-white border border-[#F5E1DF] rounded-[30px] shadow-inner aspect-square">
                <div className="relative w-20 h-20 bg-[#FFF0EE] text-[#E08B81] rounded-full flex items-center justify-center border-4 border-[#F5E1DF] animate-pulse">
                  {TRACKING_STAGES[currentStageIndex].icon}
                  
                  {/* Circular stitching outline dots */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#F1A499]/45 animate-[spin_25s_linear_infinite]" />
                </div>
                <div className="mt-4 space-y-1">
                  <span className="text-[9px] font-mono tracking-widest uppercase text-[#C58B70] font-semibold bg-[#FFF0EE] px-2.5 py-1 rounded-full">
                    {TRACKING_STAGES[currentStageIndex].duration}
                  </span>
                  <h5 className="font-serif text-sm text-[#38201E] pt-2 font-medium">
                    {TRACKING_STAGES[currentStageIndex].subtitle}
                  </h5>
                </div>
              </div>

              {/* Right Column: Artisan Details Narrative */}
              <div className="md:col-span-8 space-y-4">
                <div className="flex items-center space-x-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#E08B81] font-bold">
                    Active Workshop Progress State
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#38201E] font-light leading-tight">
                  {TRACKING_STAGES[currentStageIndex].label}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B514F] font-sans leading-relaxed font-light">
                  {TRACKING_STAGES[currentStageIndex].description}
                </p>

                {/* Micro-Interaction progress indicator bar */}
                <div className="pt-3 space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#8C716F]">
                    <span>Atelier Handcraft Complete:</span>
                    <span>{Math.round(((currentStageIndex + 1) / TRACKING_STAGES.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-black/[0.04] rounded-full overflow-hidden border border-[#F5E1DF]/40">
                    <div 
                      className="h-full bg-gradient-to-r from-[#F1A499] to-[#E08B81] transition-all duration-700 ease-out rounded-full"
                      style={{ width: `${((currentStageIndex + 1) / TRACKING_STAGES.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* COMPREHENSIVE TIMELINE STEPPER LIST */}
            <div className="bg-white border border-[#F5E1DF] rounded-[32px] p-6 sm:p-10 shadow-sm space-y-8">
              <h3 className="font-serif text-xl text-[#38201E] border-b border-[#F5E1DF]/40 pb-4 font-normal">
                Comprehensive Handcraft Log
              </h3>

              <div className="relative border-l border-[#F5E1DF]/90 pl-6 sm:pl-8 space-y-10 py-2">
                {TRACKING_STAGES.map((stage, idx) => {
                  const isActive = currentStageIndex === idx;
                  const isCompleted = idx < currentStageIndex;
                  return (
                    <div key={stage.key} className="relative group transition-all">
                      
                      {/* Left Dot Icon */}
                      <span className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-4 flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-[#E08B81] border-[#FFF8F7] text-white shadow-md shadow-[#E08B81]/25 ring-2 ring-[#E08B81]/40'
                          : isCompleted
                            ? 'bg-emerald-500 border-[#FFF8F7] text-white'
                            : 'bg-white border-[#F5E1DF] text-gray-300'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <span className="text-[9px] font-mono font-bold leading-none">{idx + 1}</span>
                        )}
                      </span>

                      {/* Content block */}
                      <div className={`space-y-1.5 p-4 rounded-[22px] transition-all ${
                        isActive 
                          ? 'bg-[#FFF8F7]/75 border border-[#E08B81]/30 shadow-sm' 
                          : 'hover:bg-black/[0.01]'
                      }`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h4 className={`font-serif text-base font-medium ${isActive ? 'text-[#E08B81]' : isCompleted ? 'text-[#38201E]' : 'text-[#8C716F]'}`}>
                            {stage.label}
                          </h4>
                          <span className="text-[10px] font-mono text-[#8C716F]/80 tracking-wider">
                            {stage.duration}
                          </span>
                        </div>
                        <p className="text-xs text-[#6B514F] font-sans font-light leading-relaxed">
                          {stage.description}
                        </p>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Back Button */}
            <div className="text-center pt-4">
              <button
                onClick={handleResetTracker}
                className="px-8 py-3.5 border border-[#F5E1DF] hover:border-[#E08B81] text-[#6B514F] hover:text-[#E08B81] text-xs font-sans tracking-widest uppercase rounded-full bg-white transition-all shadow-sm"
              >
                Track Another Order Reference
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );

  function handleResetTracker() {
    handleResetSearch();
  }
}
