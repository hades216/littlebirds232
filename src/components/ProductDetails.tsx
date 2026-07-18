import React, { useState } from 'react';
import { X, Minus, Plus, ShieldCheck, Truck, RotateCcw, MessageCircle, Star, Sparkles, Ruler } from 'lucide-react';
import { Product, CartItem } from '../types';
import { STORE_INFO } from '../data';

const KID_SIZING_DATA = [
  { age: '0-3M', height: '52 - 62 cm (20.5 - 24.4")', weight: '3.5 - 5.7 kg (7.5 - 12.5 lbs)', chest: '16.5" (42 cm)', length: '12" (30 cm)' },
  { age: '3-6M', height: '62 - 68 cm (24.4 - 26.8")', weight: '5.7 - 7.5 kg (12.5 - 16.5 lbs)', chest: '17.5" (44 cm)', length: '13.5" (34 cm)' },
  { age: '6-12M', height: '68 - 78 cm (26.8 - 30.7")', weight: '7.5 - 11.3 kg (16.5 - 25 lbs)', chest: '18.5" (47 cm)', length: '15" (38 cm)' },
  { age: '12-18M', height: '78 - 84 cm (30.7 - 33.1")', weight: '11.3 - 12.5 kg (25 - 27.5 lbs)', chest: '19.5" (49 cm)', length: '16.5" (42 cm)' },
  { age: '18-24M', height: '84 - 90 cm (33.1 - 35.4")', weight: '12.5 - 13.6 kg (27.5 - 30 lbs)', chest: '20.5" (52 cm)', length: '18" (46 cm)' },
  { age: '2-3Y', height: '90 - 98 cm (35.4 - 38.6")', weight: '13.6 - 15.5 kg (30 - 34 lbs)', chest: '21.5" (54 cm)', length: '20" (51 cm)' },
  { age: '3-4Y', height: '98 - 105 cm (38.6 - 41.3")', weight: '15.5 - 17.5 kg (34 - 38.5 lbs)', chest: '22.5" (57 cm)', length: '22" (56 cm)' },
];

interface ProductDetailsProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
  onWhatsAppInquiry: (product: Product) => void;
}

export default function ProductDetails({
  product,
  onClose,
  onAddToCart,
  onWhatsAppInquiry,
}: ProductDetailsProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeTab, setActiveTab] = useState<'story' | 'details'>('story');

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAdd = () => {
    const activePrice = product.sizePrices?.[selectedSize] || product.price;
    onAddToCart({
      product,
      selectedSize,
      selectedColor,
      quantity,
      priceAtSelection: activePrice,
    });
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 3000);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-[#38201E]/65 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-6 lg:p-10 transition-opacity duration-300"
      onClick={handleOverlayClick}
    >
      
      {/* Outer Card Container */}
      <div 
        className="relative w-full h-[92vh] max-h-[92vh] md:h-[82vh] md:max-h-[82vh] md:max-w-5xl bg-[#FFF8F7] shadow-2xl rounded-t-[32px] rounded-b-none md:rounded-[32px] overflow-hidden flex flex-col md:grid md:grid-cols-2 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button (Desktop Only) */}
        <button
          onClick={onClose}
          className="hidden md:block absolute top-4 right-4 z-30 p-2.5 bg-[#FFF8F7]/90 backdrop-blur-md hover:bg-[#38201E] hover:text-white text-[#38201E] transition-colors duration-300 rounded-full hover-trigger"
          aria-label="Close details"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {/* MOBILE VIEW (hidden on md and above) */}
        <div className="flex md:hidden flex-col h-full w-full bg-[#FFF8F7] overflow-hidden">
          {/* Mobile Drag/Visual Indicator */}
          <div className="flex justify-center pt-2.5 pb-1 shrink-0 bg-white">
            <div className="w-12 h-1 bg-[#38201E]/15 rounded-full" />
          </div>

          {/* Mobile Header Bar */}
          <div className="flex items-center justify-between px-4 pb-3 border-b border-[#F5E1DF]/65 bg-white shrink-0">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 text-xs font-sans font-bold tracking-widest uppercase text-[#E08B81] hover:text-[#C9766D] active:scale-95 transition-all"
            >
              <span className="text-sm">←</span> BACK
            </button>
            <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#38201E] font-bold">
              HEIRLOOM COLLECTION
            </span>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-black/5 rounded-full active:scale-95 transition-all"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-[#38201E]" />
            </button>
          </div>

          {/* Mobile Content (internal scroll view with strict layout caps) */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FFF8F7]/40 scrollbar-none">
            
            {/* Top Row: Compact Side-by-Side Image and Info */}
            <div className="flex gap-4 items-start shrink-0">
              {/* Product Image */}
              <div className="w-24 h-32 overflow-hidden bg-[#FFF0EE] border border-[#F5E1DF]/50 rounded-2xl shrink-0 shadow-sm">
                <img
                  src={product.images[activeImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Title, Category, Rating, Price */}
              <div className="flex-1 flex flex-col justify-between h-32 py-0.5">
                <div className="space-y-1">
                  <span className="text-[9px] font-sans tracking-widest uppercase text-[#E08B81] font-semibold">
                    {product.category === 'casual-wear' && 'Casual Wear'}
                    {product.category === 'festive' && 'Festive Wear'}
                    {product.category === 'wedding' && 'Wedding & Festive'}
                  </span>
                  <h2 className="font-serif text-sm text-[#38201E] font-normal tracking-wide leading-snug line-clamp-2">
                    {product.name}
                  </h2>
                  <div className="flex items-center text-[#F1A499] text-[10px] gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="font-sans text-[#38201E] font-medium">
                      {product.rating} ({product.reviewCount} verified)
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-[#E08B81] font-semibold text-base font-sans">
                    Rs. {(product.sizePrices?.[selectedSize] || product.price).toLocaleString()}
                  </span>
                  {product.originalPrice && (!product.sizePrices?.[selectedSize]) && (
                    <span className="text-[10px] text-[#8C716F]/65 line-through font-sans">
                      Rs. {product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Middle Row: Selection Swatches Card */}
            <div className="bg-white border border-[#F5E1DF]/50 rounded-2xl p-3.5 space-y-3.5 shadow-sm">
              {/* Size Swatch (Only if multiple sizes) */}
              {product.sizes[0] !== 'One Size' && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans uppercase tracking-[0.15em] text-[#38201E] font-bold">
                      Select Size
                    </span>
                    <button
                      onClick={() => setShowSizeGuide(true)}
                      className="text-[9px] font-sans text-[#F1A499] hover:text-[#E08B81] font-semibold flex items-center gap-1 focus:outline-none"
                    >
                      <Ruler className="w-3.5 h-3.5" /> Size Guide
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-[75px] overflow-y-auto py-0.5 scrollbar-thin">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1.5 text-[10px] font-sans tracking-wider border focus:outline-none transition-all rounded-full ${
                          selectedSize === size
                            ? 'border-[#E08B81] bg-[#E08B81] text-white font-semibold'
                            : 'border-[#F5E1DF] text-[#6B514F] bg-white hover:border-[#E08B81]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Swatch */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-sans uppercase tracking-[0.15em] text-[#38201E] font-bold">
                  Boutique Color: <span className="font-light text-[#6B514F] normal-case tracking-normal ml-0.5">{selectedColor.name}</span>
                </span>
                <div className="flex gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`relative w-7 h-7 rounded-full border transition-all focus:outline-none flex items-center justify-center ${
                        selectedColor.name === color.name
                          ? 'border-[#38201E] scale-110 ring-1 ring-[#38201E]/20'
                          : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor.name === color.name && (
                        <span className="absolute w-1.5 h-1.5 rounded-full bg-[#38201E] opacity-35" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle Row 2: Interactive Tabs for Description and Highlights */}
            <div className="border border-[#F5E1DF]/50 rounded-2xl overflow-hidden bg-white shadow-sm">
              <div className="flex border-b border-[#F5E1DF]/50 bg-[#FFF0EE]/20">
                <button
                  type="button"
                  onClick={() => setActiveTab('story')}
                  className={`flex-1 py-2.5 text-[10px] font-sans tracking-[0.15em] uppercase font-bold text-center border-r border-[#F5E1DF]/50 transition-all focus:outline-none ${
                    activeTab === 'story'
                      ? 'bg-white text-[#E08B81] font-bold'
                      : 'text-[#8C716F]/75 hover:bg-black/5 hover:text-[#38201E]'
                  }`}
                >
                  Atelier Story
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('details')}
                  className={`flex-1 py-2.5 text-[10px] font-sans tracking-[0.15em] uppercase font-bold text-center transition-all focus:outline-none ${
                    activeTab === 'details'
                      ? 'bg-white text-[#E08B81] font-bold'
                      : 'text-[#8C716F]/75 hover:bg-black/5 hover:text-[#38201E]'
                  }`}
                >
                  Craft & Spec
                </button>
              </div>
              
              <div className="p-3.5 min-h-[90px] max-h-[130px] overflow-y-auto bg-white scrollbar-thin">
                {activeTab === 'story' ? (
                  <p className="text-[11px] text-[#6B514F] font-sans leading-relaxed">
                    {product.longDescription}
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-[11px] text-[#6B514F] font-sans">
                        <span className="text-[#F1A499] mr-1.5 text-xs select-none">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

          </div>

          {/* Mobile Footer Area - STATIC, NO SCROLL */}
          <div className="p-4 bg-white border-t border-[#F5E1DF]/65 space-y-2.5 shrink-0 shadow-[0_-4px_12px_rgba(0,0,0,0.02)]">
            <div className="flex gap-2 items-center">
              {/* Compact Qty Stepper */}
              <div className="flex items-center border border-[#F5E1DF] bg-[#FFF8F7] rounded-full overflow-hidden shrink-0 h-10">
                <button
                  onClick={decrementQty}
                  className="px-3 text-[#6B514F] hover:text-[#38201E] active:bg-black/5 focus:outline-none"
                  aria-label="Decrease Quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-1.5 font-sans text-xs font-semibold text-[#38201E] min-w-[2ch] text-center">
                  {quantity}
                </span>
                <button
                  onClick={incrementQty}
                  className="px-3 text-[#6B514F] hover:text-[#38201E] active:bg-black/5 focus:outline-none"
                  aria-label="Increase Quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Main Action Button */}
              <button
                onClick={handleAdd}
                className={`flex-1 h-10 text-[10px] tracking-widest uppercase font-bold transition-all duration-300 flex items-center justify-center rounded-full shadow-md focus:outline-none active:scale-[0.98] ${
                  addedMessage
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#E08B81] text-white hover:bg-[#C9766D]'
                }`}
              >
                <span>{addedMessage ? 'Successfully Added!' : 'Add to Bag'}</span>
              </button>
            </div>

            {/* WhatsApp Inquiry Button */}
            <button
              onClick={() => onWhatsAppInquiry(product)}
              className="w-full h-10 bg-transparent border border-[#F1A499] text-[#F1A499] hover:bg-[#F1A499] hover:text-white text-[10px] tracking-widest uppercase font-bold transition-all rounded-full flex items-center justify-center gap-1.5 active:scale-[0.98]"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.024-5.122-2.887-6.989-1.864-1.865-4.343-2.89-6.984-2.891-5.439 0-9.865 4.413-9.869 9.865-.001 1.761.472 3.479 1.368 5.011l-.974 3.562 3.661-.96zm10.742-6.52c-.29-.145-1.714-.847-1.979-.942-.264-.096-.457-.145-.649.145-.192.29-.744.943-.912 1.134-.167.192-.335.216-.625.071-.29-.145-1.226-.452-2.335-1.441-.863-.77-1.446-1.72-1.616-2.011-.17-.29-.018-.447.127-.591.13-.13.29-.34.435-.508.145-.168.193-.29.29-.482.097-.192.048-.361-.024-.506-.073-.145-.649-1.564-.889-2.143-.234-.564-.471-.487-.649-.496-.167-.008-.361-.01-.554-.01s-.506.072-.77.361c-.264.29-1.011.989-1.011 2.411 0 1.422 1.035 2.793 1.18 2.987.145.193 2.036 3.111 4.931 4.364.688.298 1.226.476 1.644.609.692.22 1.321.19 1.819.115.553-.083 1.714-.7 1.957-1.378.243-.678.243-1.258.17-1.378-.072-.12-.264-.192-.554-.337z"/>
              </svg>
              <span>WhatsApp Design Inquiry</span>
            </button>
            <p className="text-[8px] text-center font-sans tracking-wide text-[#8C716F]">
              Handcrafted bespoke ethnic wear. Tap above or back to exit.
            </p>
          </div>
        </div>

        {/* DESKTOP VIEW (hidden on mobile, visible on md and up) */}
        {/* Column 1: Image Gallery */}
        <div className="hidden md:flex p-6 md:p-8 flex-col justify-between bg-[#FFF0EE]/45 border-r border-[#F5E1DF]/60 overflow-y-auto h-full">
          <div className="space-y-4">
            {/* Primary Main Image */}
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#FFF0EE] border border-[#F5E1DF]/50 relative group rounded-3xl">
              <img
                src={product.images[activeImageIndex]}
                alt={`${product.name} primary preview`}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {product.isBestSeller && (
                <span className="absolute top-4 left-4 bg-[#E08B81] text-white text-[8px] font-sans tracking-[0.2em] uppercase px-3 py-1 z-10 font-medium rounded-full">
                  Artisan Curated
                </span>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative w-20 aspect-[4/5] overflow-hidden border transition-all duration-300 focus:outline-none hover-trigger shrink-0 rounded-2xl ${
                      activeImageIndex === index
                        ? 'border-[#E08B81] ring-1 ring-[#E08B81]/30 scale-95'
                        : 'border-[#F5E1DF]/60 hover:border-[#E08B81]/60'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick trust assurances */}
          <div className="hidden md:grid grid-cols-3 gap-2 mt-8 pt-6 border-t border-[#F5E1DF]/55 text-center">
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-5 h-5 text-[#E08B81] mb-1.5 stroke-[1.25]" />
              <span className="text-[10px] font-sans text-[#38201E] font-medium uppercase tracking-wider">100% Organic</span>
              <span className="text-[9px] font-sans text-[#8C716F] tracking-wide mt-0.5">GOTS Certified</span>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="w-5 h-5 text-[#E08B81] mb-1.5 stroke-[1.25]" />
              <span className="text-[10px] font-sans text-[#38201E] font-medium uppercase tracking-wider">Nationwide</span>
              <span className="text-[9px] font-sans text-[#8C716F] tracking-wide mt-0.5">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw className="w-5 h-5 text-[#E08B81] mb-1.5 stroke-[1.25]" />
              <span className="text-[10px] font-sans text-[#38201E] font-medium uppercase tracking-wider">Easy Exchange</span>
              <span className="text-[9px] font-sans text-[#8C716F] tracking-wide mt-0.5">Over Instagram</span>
            </div>
          </div>
        </div>

        {/* Column 2: Product Specifications & Purchase Actions (Desktop Only) */}
        <div className="hidden md:flex p-6 md:p-8 flex-col justify-between overflow-y-auto h-full">
          <div className="space-y-6">
            
            {/* Category & Badge */}
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#E08B81] font-semibold">
                {product.category === 'casual-wear' && 'Casual Wear'}
                {product.category === 'festive' && 'Festive'}
                {product.category === 'wedding' && 'Wedding'}
                {product.subcategory && ` • ${
                  product.subcategory === 'summer-collection' ? 'Summer Collection' :
                  product.subcategory === 'winter-collection' ? 'Winter Collection' :
                  product.subcategory === 'formal' ? 'Formal' :
                  product.subcategory === 'semi-formal' ? 'Semi Formal' :
                  product.subcategory === 'partywear' ? 'Partywear' :
                  product.subcategory === 'bridal-groom' ? 'Bridal & Groom' :
                  product.subcategory === 'royal-heritage' ? 'Royal Heritage' :
                  product.subcategory === 'shehnai-festive' ? 'Shehnai Festive' :
                  product.subcategory
                }`}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#F5E1DF]" />
              <div className="flex items-center text-[#F1A499]">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="text-[11px] font-sans text-[#38201E] font-medium ml-1">
                  {product.rating} ({product.reviewCount} verified)
                </span>
              </div>
            </div>

            {/* Title & Price */}
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#38201E] font-normal tracking-wide leading-tight mb-2">
                {product.name}
              </h2>
              <div className="flex items-center space-x-3 mt-2 font-sans">
                <span className="text-[#E08B81] font-semibold text-xl">
                  Rs. {(product.sizePrices?.[selectedSize] || product.price).toLocaleString()}
                </span>
                {product.originalPrice && (!product.sizePrices?.[selectedSize]) && (
                  <span className="text-xs text-[#8C716F]/65 line-through">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.sizePrices?.[selectedSize] && (
                  <span className="text-[9px] font-sans text-[#E08B81] uppercase tracking-wider bg-[#FFF0EE] px-2 py-0.5 rounded-full border border-[#F5E1DF] font-medium">
                    Size Specific Pricing
                  </span>
                )}
              </div>
            </div>

            {/* Paragraph Description */}
            <p className="text-xs sm:text-sm text-[#6B514F] font-sans leading-relaxed">
              {product.longDescription}
            </p>

            {/* Checklist Features */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#38201E] font-semibold flex items-center">
                <Sparkles className="w-3.5 h-3.5 text-[#E08B81] mr-1.5" /> Product Highlights
              </span>
              <ul className="space-y-1.5">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-xs text-[#6B514F] font-sans">
                    <span className="text-[#F1A499] mr-2 text-sm select-none">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Size Selector */}
            {product.sizes[0] !== 'One Size' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#38201E] font-semibold">
                    Select Size
                  </span>
                  <button
                    onClick={() => setShowSizeGuide(true)}
                    className="text-[10px] font-sans text-[#F1A499] hover:text-[#E08B81] hover:underline underline-offset-4 transition-all duration-300 tracking-wide font-medium flex items-center gap-1.5 focus:outline-none"
                  >
                    <Ruler className="w-3.5 h-3.5 stroke-[1.5]" /> Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-2 text-xs font-sans tracking-wider border focus:outline-none transition-all duration-300 hover-trigger rounded-full ${
                        selectedSize === size
                          ? 'border-[#E08B81] bg-[#E08B81] text-white'
                          : 'border-[#F5E1DF] text-[#6B514F] hover:border-[#E08B81] hover:text-[#E08B81]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Swatch Selector */}
            <div className="space-y-3">
              <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#38201E] font-semibold">
                Fabric Color: <span className="font-light text-[#6B514F] normal-case tracking-normal ml-1">{selectedColor.name}</span>
              </span>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`relative w-8 h-8 rounded-full border transition-all duration-300 focus:outline-none hover-trigger flex items-center justify-center ${
                      selectedColor.name === color.name
                        ? 'border-[#38201E] scale-115'
                        : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor.name === color.name && (
                      <span className="absolute w-2 h-2 rounded-full bg-[#38201E] opacity-35" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Add Actions */}
            <div className="space-y-3">
              <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#38201E] font-semibold">
                Quantity
              </span>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-[#F5E1DF] bg-[#FFF8F7] rounded-full overflow-hidden">
                  <button
                    onClick={decrementQty}
                    className="p-2.5 px-4 text-[#6B514F] hover:text-[#38201E] hover:bg-black/5 transition-colors focus:outline-none hover-trigger"
                    aria-label="Decrease Quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-5 font-sans text-sm font-medium text-[#38201E] select-none min-w-[3ch] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQty}
                    className="p-2.5 px-4 text-[#6B514F] hover:text-[#38201E] hover:bg-black/5 transition-colors focus:outline-none hover-trigger"
                    aria-label="Increase Quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Checkout & Purchase actions panel */}
          <div className="mt-8 pt-6 border-t border-[#F5E1DF]/50 space-y-3.5">
            {/* Primary ADD TO BAG Button */}
            <button
              onClick={handleAdd}
              className={`w-full py-4 text-xs tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg focus:outline-none hover-trigger rounded-full ${
                addedMessage
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-[#E08B81] text-white hover:bg-[#C9766D] shadow-[#E08B81]/15'
              }`}
            >
              <span>{addedMessage ? 'Successfully Added!' : 'Add to Shopping Bag'}</span>
            </button>

            {/* WhatsApp Custom Inquiry Button */}
            <button
              onClick={() => onWhatsAppInquiry(product)}
              className="w-full py-3.5 bg-transparent border border-[#F1A499] text-[#F1A499] hover:bg-[#F1A499] hover:text-white text-xs tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none hover-trigger rounded-full"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.024-5.122-2.887-6.989-1.864-1.865-4.343-2.89-6.984-2.891-5.439 0-9.865 4.413-9.869 9.865-.001 1.761.472 3.479 1.368 5.011l-.974 3.562 3.661-.96zm10.742-6.52c-.29-.145-1.714-.847-1.979-.942-.264-.096-.457-.145-.649.145-.192.29-.744.943-.912 1.134-.167.192-.335.216-.625.071-.29-.145-1.226-.452-2.335-1.441-.863-.77-1.446-1.72-1.616-2.011-.17-.29-.018-.447.127-.591.13-.13.29-.34.435-.508.145-.168.193-.29.29-.482.097-.192.048-.361-.024-.506-.073-.145-.649-1.564-.889-2.143-.234-.564-.471-.487-.649-.496-.167-.008-.361-.01-.554-.01s-.506.072-.77.361c-.264.29-1.011.989-1.011 2.411 0 1.422 1.035 2.793 1.18 2.987.145.193 2.036 3.111 4.931 4.364.688.298 1.226.476 1.644.609.692.22 1.321.19 1.819.115.553-.083 1.714-.7 1.957-1.378.243-.678.243-1.258.17-1.378-.072-.12-.264-.192-.554-.337z"/>
              </svg>
              <span>Inquire / DM On WhatsApp</span>
            </button>

            {/* Custom note */}
            <p className="text-[10px] font-sans text-[#8C716F] text-center tracking-wide leading-relaxed">
              We specialize in custom sleeve styles, color options, and newborn sizes. <br />
              Inquire directly on WhatsApp {STORE_INFO.whatsapp} for bespoke matching sets.
            </p>
          </div>
        </div>

      </div>

      {/* --- SIZE GUIDE MODAL --- */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-[#38201E]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
          <div className="relative w-full max-w-2xl bg-[#FFF8F7] shadow-2xl rounded-[24px] p-6 md:p-8 animate-fade-in border border-[#F5E1DF] max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setShowSizeGuide(false)}
              className="absolute top-4 right-4 p-2.5 bg-[#FFF8F7]/90 hover:bg-[#38201E] hover:text-white text-[#38201E] transition-all duration-300 rounded-full"
              aria-label="Close size guide"
            >
              <X className="w-4 h-4 stroke-[2]" />
            </button>
            
            {/* Modal Header */}
            <div className="mb-6 pr-8">
              <span className="text-[10px] font-sans tracking-[0.25em] text-[#F1A499] uppercase font-bold flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5" /> Size Chart & Fit Guide
              </span>
              <h3 className="font-serif text-2xl text-[#38201E] font-normal tracking-wide mt-1">
                Kids Sizing & Measurement Directory
              </h3>
              <p className="text-xs text-[#8C716F] mt-1.5 leading-relaxed font-sans">
                Our designer ethnic wear (kurta sets, sherwanis, lehengas) is meticulously tailored with pure breathable linings. Every garment features inside seam margins to support growing kids.
              </p>
            </div>
            
            {/* Table Container */}
            <div className="overflow-x-auto rounded-2xl border border-[#F5E1DF]/80 bg-[#FFF8F7]">
              <table className="w-full text-left border-collapse font-sans text-xs">
                <thead>
                  <tr className="bg-[#FFF0EE]/80 border-b border-[#F5E1DF] text-[#38201E] font-semibold">
                    <th className="p-3.5 tracking-wider">Age / Size</th>
                    <th className="p-3.5 tracking-wider">Height</th>
                    <th className="p-3.5 tracking-wider">Weight</th>
                    <th className="p-3.5 tracking-wider">Garment Chest</th>
                    <th className="p-3.5 tracking-wider">Garment Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5E1DF]/40 text-[#6B514F]">
                  {KID_SIZING_DATA.map((row, idx) => {
                    const isSelectedSize = selectedSize === row.age;
                    return (
                      <tr 
                        key={idx} 
                        className={`hover:bg-[#FFF0EE]/35 transition-colors duration-200 ${
                          isSelectedSize ? 'bg-[#E08B81]/10 font-medium text-[#38201E]' : ''
                        }`}
                      >
                        <td className="p-3.5 font-semibold text-[#38201E]">
                          <div className="flex items-center gap-1.5">
                            {row.age}
                            {isSelectedSize && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E08B81]" />
                            )}
                          </div>
                        </td>
                        <td className="p-3.5">{row.height}</td>
                        <td className="p-3.5">{row.weight}</td>
                        <td className="p-3.5 font-mono text-[11px] text-[#38201E]">{row.chest}</td>
                        <td className="p-3.5 font-mono text-[11px] text-[#38201E]">{row.length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            {/* Custom Advice */}
            <div className="mt-6 bg-[#FFF0EE]/30 border border-[#F5E1DF]/80 rounded-2xl p-4 flex gap-3.5 text-xs text-[#6B514F] leading-relaxed">
              <span className="text-xl select-none">💡</span>
              <div>
                <p className="font-semibold text-[#38201E] mb-1 font-serif text-sm">Perfect Fit Recommendations</p>
                <ul className="list-disc pl-4 space-y-1 text-[#8C716F] font-sans text-[11px]">
                  <li>If your child is between sizes, we suggest sizing up for comfortable celebratory movement.</li>
                  <li>All our ethnic kurtas and party dresses have soft cotton-silk double linings to keep sensitive skin itch-free.</li>
                  <li>Need custom sleeve length or tailored measurements? Just click <strong>Inquire / DM On Instagram</strong> below to speak with our head designer.</li>
                </ul>
              </div>
            </div>

            {/* Quick Action Close button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowSizeGuide(false)}
                className="px-6 py-2.5 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs tracking-wider uppercase font-semibold transition-all duration-300 rounded-full focus:outline-none shadow-md shadow-[#E08B81]/15"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
