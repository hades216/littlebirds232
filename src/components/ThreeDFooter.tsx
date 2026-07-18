import React, { useState, useRef } from 'react';
import { STORE_INFO } from '../data';
import { ActiveSection } from '../types';
import ThreeDFooterCanvas from './ThreeDFooterCanvas';
import { MapPin, Phone, Mail, Instagram, ArrowUp, Sparkles, Send, Globe, ShieldCheck } from 'lucide-react';

interface ThreeDFooterProps {
  setActiveSection: (section: ActiveSection) => void;
}

export default function ThreeDFooter({ setActiveSection }: ThreeDFooterProps) {
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // Tracking mouse positions for 3D card tilts
  const [tilt1, setTilt1] = useState({ x: 0, y: 0 });
  const [tilt2, setTilt2] = useState({ x: 0, y: 0 });
  const [tilt3, setTilt3] = useState({ x: 0, y: 0 });
  const [tilt4, setTilt4] = useState({ x: 0, y: 0 });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  const handleTilt = (
    e: React.MouseEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>,
    setTilt: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top;  // y position within element
    
    // Normalize coordinates around center (0,0) from -1 to 1
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;
    
    // Max tilt angles in degrees
    const maxTilt = 8; 
    setTilt({ x: normX * maxTilt, y: -normY * maxTilt });
  };

  const resetTilt = (setTilt: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>) => {
    setTilt({ x: 0, y: 0 });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#191024] text-zinc-100 py-12 sm:py-16 overflow-hidden border-t border-white/5 select-none">
      
      {/* Cinematic loopable video background matching the Hero */}
      <div className="absolute inset-0 overflow-hidden select-none pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.05]"
          src="https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-gold-fabric-flowing-42289-large.mp4"
        />
        {/* Luxurious colorful gradient overlay for maximum text contrast, transitioning through rich twilight violet, vibrant sunset rose, and deep rich plum */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#191024]/94 via-[#3D182E]/85 to-[#120B1A]/98 opacity-96 z-10" />
        <div className="absolute inset-0 bg-[#422238]/25 mix-blend-color-burn z-10" />

        {/* Ambient Glowing Color Orbs for a premium, agency-style colorful depth */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 opacity-75 mix-blend-screen">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-[#FF8B94] blur-[130px] animate-pulse" style={{ animationDuration: '10s' }} />
          <div className="absolute top-[20%] -right-[15%] w-[65%] h-[65%] rounded-full bg-[#D1BBFF] blur-[140px] animate-pulse" style={{ animationDuration: '14s' }} />
          <div className="absolute -bottom-[10%] left-[15%] w-[60%] h-[60%] rounded-full bg-[#FFAAA6] blur-[120px] animate-pulse" style={{ animationDuration: '12s' }} />
        </div>
      </div>

      {/* 3D WebGL Web Scene Render */}
      <ThreeDFooterCanvas />

      {/* Decorative ambient light leaks representing warm sun glare */}
      <div className="absolute top-[-300px] left-[-200px] w-[600px] h-[600px] rounded-full bg-[#FF8B94]/15 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-300px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#D1BBFF]/15 blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Top Floating Newsletter & Brand Pitch Layer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 pb-8 border-b border-white/10">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E6A085] animate-pulse" />
              <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-[#E6A085] font-semibold">The Keepsake Club</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-extralight tracking-wide text-white leading-tight">
              Keep Up with the <span className="italic font-normal text-[#E6A085]">Little Birdss</span> flock
            </h3>
            <p className="text-xs text-zinc-300 font-sans leading-relaxed max-w-xl font-light">
              Receive beautiful stories about traditional Pakistani embroidery work, slow family heirloom fashion blueprints, and priority access to limited edition seasonal collections.
            </p>
          </div>

          <div className="lg:col-span-5 w-full">
            {newsletterSubscribed ? (
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-center space-y-1 backdrop-blur-md animate-fade-in-up">
                <p className="font-serif text-sm text-[#E6A085] font-medium">✨ Welcome to the Flock</p>
                <p className="text-[11px] text-zinc-300 font-sans">You are now subscribed. A whimsical welcome letter is flying to your inbox.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center w-full max-w-md ml-auto">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email coordinates..."
                  className="w-full px-5 py-3 bg-white/5 border border-white/15 focus:border-[#E6A085] text-xs font-sans text-white outline-none focus:ring-1 focus:ring-[#E6A085]/30 rounded-full placeholder-white/30 pr-16 transition-all backdrop-blur-md"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 px-4 py-2 bg-[#C58B70] hover:bg-[#B78474] text-white text-[11px] font-sans uppercase tracking-wider rounded-full transition-all flex items-center gap-1 hover:scale-105"
                >
                  <Send className="w-3 h-3" />
                  <span>Join</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 3D Immersive Tilt Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10">
          
          {/* Card 1: Brand Info */}
          <div
            ref={card1Ref}
            onMouseMove={(e) => !isMobile && handleTilt(e, card1Ref, setTilt1)}
            onMouseLeave={() => !isMobile && resetTilt(setTilt1)}
            className="p-6 bg-black/45 border border-white/10 rounded-[24px] backdrop-blur-md shadow-2xl transition-all duration-300 ease-out flex flex-col justify-between h-full"
            style={{
              transform: isMobile ? undefined : `perspective(1000px) rotateX(${tilt1.y}deg) rotateY(${tilt1.x}deg) translateZ(10px)`,
            }}
          >
            <div className="space-y-3">
              <h4 className="font-serif text-base tracking-[0.15em] text-white font-medium">LITTLE BIRDSS</h4>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#E6A085]/10 border border-[#E6A085]/20 text-[9px] font-sans tracking-widest uppercase text-[#E6A085] rounded-full font-semibold">
                <Globe className="w-2.5 h-2.5" /> Pakistan Atelier
              </span>
              <p className="text-xs text-zinc-300 font-sans leading-relaxed font-light pt-1">
                We design premium kids ethnic wear and luxury designer party wear, adorned with stunning handcrafted tilla embroidery and gold embellishments.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 text-[10px] text-[#E6A085] font-sans uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Premium Luxury Designer Wear</span>
            </div>
          </div>

          {/* Card 2: Quick Links */}
          <div
            ref={card2Ref}
            onMouseMove={(e) => !isMobile && handleTilt(e, card2Ref, setTilt2)}
            onMouseLeave={() => !isMobile && resetTilt(setTilt2)}
            className="p-6 bg-black/45 border border-white/10 rounded-[24px] backdrop-blur-md shadow-2xl transition-all duration-300 ease-out flex flex-col h-full"
            style={{
              transform: isMobile ? undefined : `perspective(1000px) rotateX(${tilt2.y}deg) rotateY(${tilt2.x}deg) translateZ(10px)`,
            }}
          >
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#E6A085] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#E6A085] rounded-full" /> Atelier Links
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-300 font-sans font-light flex-grow">
              <li>
                <button onClick={() => setActiveSection('home')} className="hover:text-[#E6A085] transition-colors focus:outline-none flex items-center gap-1 group">
                  <span className="w-0 group-hover:w-2 h-[1px] bg-[#E6A085] transition-all" />
                  <span>Home Welcome</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveSection('shop')} className="hover:text-[#E6A085] transition-colors focus:outline-none flex items-center gap-1 group">
                  <span className="w-0 group-hover:w-2 h-[1px] bg-[#E6A085] transition-all" />
                  <span>Browse Collections</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveSection('about')} className="hover:text-[#E6A085] transition-colors focus:outline-none flex items-center gap-1 group">
                  <span className="w-0 group-hover:w-2 h-[1px] bg-[#E6A085] transition-all" />
                  <span>Our Heritage Story</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveSection('contact')} className="hover:text-[#E6A085] transition-colors focus:outline-none flex items-center gap-1 group">
                  <span className="w-0 group-hover:w-2 h-[1px] bg-[#E6A085] transition-all" />
                  <span>Send Inquiries</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveSection('woocommerce')} className="hover:text-[#E6A085] transition-colors focus:outline-none flex items-center gap-1 group">
                  <span className="w-0 group-hover:w-2 h-[1px] bg-[#E6A085] transition-all" />
                  <span>WooCommerce Hub</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Card 3: Customer Policies */}
          <div
            ref={card3Ref}
            onMouseMove={(e) => !isMobile && handleTilt(e, card3Ref, setTilt3)}
            onMouseLeave={() => !isMobile && resetTilt(setTilt3)}
            className="p-6 bg-black/45 border border-white/10 rounded-[24px] backdrop-blur-md shadow-2xl transition-all duration-300 ease-out flex flex-col h-full"
            style={{
              transform: isMobile ? undefined : `perspective(1000px) rotateX(${tilt3.y}deg) rotateY(${tilt3.x}deg) translateZ(10px)`,
            }}
          >
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#E6A085] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#E6A085] rounded-full" /> Customer Policies
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-300 font-sans font-light flex-grow">
              <li className="flex items-start gap-2">
                <span className="text-[#E6A085]">✓</span>
                <span>Nationwide Cash on Delivery (COD)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E6A085]">✓</span>
                <span>Secure Bank Transfer Details</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E6A085]">✓</span>
                <span>Free Delivery orders &gt; Rs. 10,000</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E6A085]">✓</span>
                <span>24-hour custom stitching blueprints</span>
              </li>
            </ul>
          </div>

          {/* Card 4: Contact Coordinates */}
          <div
            ref={card4Ref}
            onMouseMove={(e) => !isMobile && handleTilt(e, card4Ref, setTilt4)}
            onMouseLeave={() => !isMobile && resetTilt(setTilt4)}
            className="p-6 bg-black/45 border border-white/10 rounded-[24px] backdrop-blur-md shadow-2xl transition-all duration-300 ease-out flex flex-col h-full"
            style={{
              transform: isMobile ? undefined : `perspective(1000px) rotateX(${tilt4.y}deg) rotateY(${tilt4.x}deg) translateZ(10px)`,
            }}
          >
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#E6A085] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#E6A085] rounded-full" /> Coordinates
            </h4>
            <ul className="space-y-3 text-xs text-zinc-300 font-sans font-light flex-grow">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#E6A085] shrink-0" />
                <span>Gulberg III, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E6A085] shrink-0" />
                <span>WhatsApp: {STORE_INFO.whatsapp}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E6A085] shrink-0" />
                <span>Email: {STORE_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#E6A085] shrink-0" />
                <a href={STORE_INFO.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#E6A085] transition-colors">
                  {STORE_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Dynamic sub-footer with scroll back up action */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-[11px] font-sans text-zinc-400 relative">
          <p>© {new Date().getFullYear()} Little Birdss PK. Curated beautifully in Pakistan.</p>
          
          <div className="flex items-center space-x-6">
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => setActiveSection('about')}>Slow Fashion Atelier</span>
            <span className="h-3 w-[1px] bg-white/10" />
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => setActiveSection('shop')}>Pure Natural Linen</span>
          </div>

          {/* Exquisite 3D back-to-top button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center justify-center p-2.5 bg-white/5 border border-white/15 rounded-full text-white hover:text-[#E6A085] hover:border-[#E6A085]/35 transition-all duration-300 shadow-md hover:scale-110 active:scale-95 focus:outline-none"
            title="Scroll Back To Skies"
          >
            <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>

      </div>
    </footer>
  );
}
