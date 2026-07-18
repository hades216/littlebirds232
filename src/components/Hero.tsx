import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import HeroThreeCanvas from './HeroThreeCanvas';

interface HeroProps {
  onDiscoverClick: () => void;
  tagline: string;
}

export default function Hero({ onDiscoverClick, tagline }: HeroProps) {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#FAF8F5]">
      {/* Background Cinematic Video with Muted Warm Overlay */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.05]"
          src="https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-gold-fabric-flowing-42289-large.mp4"
        />
        {/* Luxurious colorful gradient overlay for maximum text contrast, transitioning through rich twilight violet, vibrant sunset rose, and soft white */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#251322]/90 via-[#451D31]/75 to-[#FFFFFF] opacity-95 z-10" />
        <div className="absolute inset-0 bg-[#5C2B44]/15 mix-blend-color-burn z-10" />

        {/* Ambient Glowing Color Orbs for a premium, agency-style colorful sky depth */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 opacity-75 mix-blend-screen">
          <div className="absolute -top-[30%] -left-[15%] w-[80%] h-[80%] rounded-full bg-[#FFAAA6] blur-[140px] animate-pulse" style={{ animationDuration: '9s' }} />
          <div className="absolute top-[10%] -right-[20%] w-[70%] h-[70%] rounded-full bg-[#E08B81] blur-[150px] animate-pulse" style={{ animationDuration: '13s' }} />
          <div className="absolute -bottom-[20%] left-[10%] w-[75%] h-[75%] rounded-full bg-[#FFD3D1] blur-[130px] animate-pulse" style={{ animationDuration: '11s' }} />
        </div>
      </div>

      {/* 3D Immersive WebGL Layer */}
      <HeroThreeCanvas />

      {/* Decorative CSS Bird Silhouettes with advanced fluid animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-15">
        <div className="css-bird css-bird-1">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
            <path d="M 20 48 C 32 30, 42 38, 52 42 C 62 38, 72 32, 84 48 C 70 52, 60 45, 52 56 C 44 45, 34 52, 20 48 Z" className="css-bird-wings" />
          </svg>
        </div>
        <div className="css-bird css-bird-2">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
            <path d="M 20 48 C 32 30, 42 38, 52 42 C 62 38, 72 32, 84 48 C 70 52, 60 45, 52 56 C 44 45, 34 52, 20 48 Z" className="css-bird-wings" />
          </svg>
        </div>
        <div className="css-bird css-bird-3">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
            <path d="M 20 48 C 32 30, 42 38, 52 42 C 62 38, 72 32, 84 48 C 70 52, 60 45, 52 56 C 44 45, 34 52, 20 48 Z" className="css-bird-wings" />
          </svg>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Subtitle / Brand Tagline */}
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.45em] uppercase text-[#F3EFE9] font-medium mb-4 animate-fade-in-up drop-shadow-md">
          {tagline}
        </p>

        {/* Title */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extralight tracking-wider text-white mb-8 leading-[1.15] animate-fade-in-up drop-shadow-md">
          Luxury Ethnic & <br />
          <span className="font-normal italic text-[#FFAAA6] drop-shadow-sm">Party Wear</span> For Kids
        </h1>

        {/* Short Concept description */}
        <p className="font-sans text-sm sm:text-base text-[#FFF0EE] max-w-xl mx-auto mb-10 leading-relaxed font-light tracking-wide animate-fade-in-up delay-100 drop-shadow-sm">
          Exquisite kids ethnic garments, designer celebratory gowns, velvet sherwanis, and luxury accessories, handcrafted for magical memories.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 animate-fade-in-up delay-200">
          <button
            onClick={onDiscoverClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#E08B81] text-white text-xs tracking-widest uppercase hover:bg-[#C9766D] transition-all duration-300 rounded-full shadow-lg shadow-[#E08B81]/20 hover-trigger flex items-center justify-center space-x-2"
          >
            <span>Discover The Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onDiscoverClick}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-[#FFF8F7]/40 text-[#FFF8F7] text-xs tracking-widest uppercase hover:bg-[#FFF8F7] hover:text-[#422F2E] hover:border-[#FFF8F7] transition-all duration-300 rounded-full hover-trigger"
          >
            Our Story
          </button>
        </div>
      </div>

      {/* Decorative Chevron Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-1 animate-bounce duration-[2s]">
        <span className="text-[9px] font-sans tracking-[0.3em] uppercase text-[#FAF8F5]/80 drop-shadow-sm">Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 text-[#FAF8F5]" />
      </div>
    </section>
  );
}
