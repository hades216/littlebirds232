import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Instagram, ArrowUpRight, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';

import Cursor from './components/Cursor';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import About from './components/About';
import Contact from './components/Contact';
import ScrollReveal from './components/ScrollReveal';
import ThreeDFooter from './components/ThreeDFooter';
import WooCommerceHub from './components/WooCommerceHub';
import AtelierAdmin from './components/AtelierAdmin';
import OrderStatusTracker from './components/OrderStatusTracker';

import { PRODUCTS, CATEGORIES, STORE_INFO, REVIEWS } from './data';
import { ActiveSection, CartItem, Product } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeProducts, setActiveProducts] = useState<Product[]>(() => {
    const custom = localStorage.getItem('little_birdss_custom_products');
    if (custom) {
      try {
        return JSON.parse(custom);
      } catch (e) {}
    }
    const saved = localStorage.getItem('little_birdss_woo_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.useWooProducts) {
          // If they chose to use WooCommerce, fetch from localStorage if stored, or we let WooCommerceHub fetch it on load
          const cached = localStorage.getItem('little_birdss_woo_products_cache');
          if (cached) {
            return JSON.parse(cached);
          }
        }
      } catch (e) {}
    }
    return PRODUCTS;
  });
  const [isUsingWooProducts, setIsUsingWooProducts] = useState(() => {
    const saved = localStorage.getItem('little_birdss_woo_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.useWooProducts || false;
      } catch (e) {}
    }
    return false;
  });
  
  // Initialize Cart from LocalStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('little_birdss_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing cart items', e);
      }
    }
    return [];
  });

  // Shop filter states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // featured, price-low, price-high, ratings

  // Save Cart to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem('little_birdss_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Scroll to top when section changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  // Synchronize category filters with active category pages
  useEffect(() => {
    if (activeSection === 'casual-wear') {
      setSelectedCategory('casual-wear');
      setSelectedSubcategory('all');
    } else if (activeSection === 'festive') {
      setSelectedCategory('festive');
      setSelectedSubcategory('all');
    } else if (activeSection === 'wedding') {
      setSelectedCategory('wedding');
      setSelectedSubcategory('all');
    } else if (activeSection === 'shop') {
      setSelectedCategory('all');
      setSelectedSubcategory('all');
    }
  }, [activeSection]);

  // Cart operations
  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prevCart) => {
      // Check if item with same ID, size, and color already exists
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.selectedSize === newItem.selectedSize &&
          item.selectedColor.name === newItem.selectedColor.name
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += newItem.quantity;
        return updated;
      }
      return [...prevCart, newItem];
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    setCartItems((prevCart) => {
      const updated = [...prevCart];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleImportWooProducts = (newProducts: Product[]) => {
    setActiveProducts(newProducts);
    setIsUsingWooProducts(true);
    localStorage.setItem('little_birdss_woo_products_cache', JSON.stringify(newProducts));
  };

  const handleResetWooProducts = () => {
    setActiveProducts(PRODUCTS);
    setIsUsingWooProducts(false);
    localStorage.removeItem('little_birdss_woo_products_cache');
  };

  const handleCatalogChange = (newProducts: Product[]) => {
    setActiveProducts(newProducts);
    localStorage.setItem('little_birdss_custom_products', JSON.stringify(newProducts));
  };

  // Open WhatsApp with product inquiry template
  const handleWhatsAppInquiry = (product: Product) => {
    const text = `Hello Little Birdss PK! 🕊️ I am interested in inquiring about "${product.name}" (Rs. ${product.price.toLocaleString()}). Could you please share options for custom sizing or matching sets? Thanks!`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/923486516904?text=${encoded}`, '_blank');
  };

  // Filtered products for Shop View
  const filteredProducts = activeProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSubcategory = selectedSubcategory === 'all' || product.subcategory === selectedSubcategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.subcategory && product.subcategory.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSubcategory && matchesSearch;
  });

  // Sorted products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'ratings') return b.rating - a.rating;
    return 0; // featured/default
  });

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden flex flex-col justify-between selection:bg-[#7D8471]/30 selection:text-[#4A443F]">
      {/* Premium Cursor overlay */}
      <Cursor />

      {/* Global Navigation Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        cartCount={cartCount}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main Page Body Router */}
      <main className="flex-grow pt-0">
        
        {/* VIEW 1: HOME PAGE */}
        {activeSection === 'home' && (
          <div className="space-y-24 pb-20">
            {/* Cinematic Hero */}
            <Hero
              tagline={STORE_INFO.tagline}
              onDiscoverClick={() => setActiveSection('shop')}
            />

            {/* Bestselling Teaser Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
              <ScrollReveal>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                  <div className="space-y-3">
                    <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#C58B70] font-semibold">
                      The Curated Nest
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-extralight tracking-wide text-[#3A3F35]">
                      Heirloom Masterpieces
                    </h2>
                    <p className="text-xs text-[#8C8279] font-sans tracking-wider max-w-md">
                      Our most beloved, timeless garments stitched manually with natural organic flax linen and pure hypoallergenic cotton.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveSection('shop')}
                    className="mt-4 md:mt-0 text-xs font-sans tracking-widest uppercase text-[#7D8471] hover:text-[#3A3F35] transition-colors duration-300 font-semibold border-b border-[#7D8471]/30 pb-1 hover-trigger focus:outline-none"
                  >
                    View All Collections →
                  </button>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {activeProducts.filter(p => p.isBestSeller).slice(0, 4).map((product, index) => (
                  <ScrollReveal key={product.id} delay={index * 120} direction="up" className="h-full">
                    <ProductCard
                      product={product}
                      onProductClick={setSelectedProduct}
                    />
                  </ScrollReveal>
                ))}
              </div>
            </section>

            {/* Process / Craftsmanship Narrative banner */}
            <section className="bg-[#FAF8F5] border-y border-[#EBE6DE] py-20 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <ScrollReveal direction="left" className="space-y-6">
                    <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#C58B70] font-semibold">
                      Our Craftsmanship
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl font-extralight text-[#3A3F35] leading-tight">
                      Made with Pure Love, <br />
                      Worn in Pure Magic.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B635B] font-sans leading-relaxed font-light">
                      At Little Birdss PK, we refuse the shortcuts of industrial mass manufacture. Each custom collar is drafted manually, each flower bud is embroidered using traditional silk thread stitches, and each wooden button is sewn by hand to ensure structural integrity and organic purity.
                    </p>
                    <div className="grid grid-cols-2 gap-6 pt-4">
                      <div className="space-y-2">
                        <span className="text-2xl font-serif text-[#7D8471] font-semibold">100%</span>
                        <h4 className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#4A443F]">Organic Certified</h4>
                        <p className="text-xs text-[#8C8279] font-sans">Every yarn is GOTS certified chemical-free.</p>
                      </div>
                      <div className="space-y-2">
                        <span className="text-2xl font-serif text-[#7D8471] font-semibold">50+</span>
                        <h4 className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#4A443F]">Artisan Mothers</h4>
                        <p className="text-xs text-[#8C8279] font-sans">Empowering women across Pakistan with fair wages.</p>
                      </div>
                    </div>

                    {/* Hand-drawn Bird Bullet Points */}
                    <div className="space-y-4 pt-6 border-t border-[#EBE6DE]/60">
                      <h4 className="font-sans text-[10px] font-semibold uppercase tracking-widest text-[#C58B70]">
                        The Pillars of Our Atelier
                      </h4>
                      <ul className="space-y-3.5">
                        <li className="flex items-start space-x-3.5 text-xs sm:text-sm text-[#6B514F] font-light leading-relaxed">
                          <img
                            src="/assets/images/bird_icon_one.jpg"
                            alt="Bird Icon One"
                            className="w-5 h-5 sm:w-6 sm:h-6 object-contain rounded-full border border-[#F5E1DF]/50 bg-white p-0.5 shrink-0 shadow-sm"
                            referrerPolicy="no-referrer"
                          />
                          <span>
                            <strong className="font-medium text-[#422F2E]">Artisanal Block Printing:</strong> Every pattern is hand-pressed using seasoned rosewood blocks and organic vegetable dyes.
                          </span>
                        </li>
                        <li className="flex items-start space-x-3.5 text-xs sm:text-sm text-[#6B514F] font-light leading-relaxed">
                          <img
                            src="/assets/images/bird_icon_two.jpg"
                            alt="Bird Icon Two"
                            className="w-5 h-5 sm:w-6 sm:h-6 object-contain rounded-full border border-[#F5E1DF]/50 bg-white p-0.5 shrink-0 shadow-sm"
                            referrerPolicy="no-referrer"
                          />
                          <span>
                            <strong className="font-medium text-[#422F2E]">Traditional Gota Patti:</strong> Authentic gold ribbon motifs hand-folded and meticulously stitched onto pure raw silk.
                          </span>
                        </li>
                        <li className="flex items-start space-x-3.5 text-xs sm:text-sm text-[#6B514F] font-light leading-relaxed">
                          <img
                            src="/assets/images/bird_icon_three.jpg"
                            alt="Bird Icon Three"
                            className="w-5 h-5 sm:w-6 sm:h-6 object-contain rounded-full border border-[#F5E1DF]/50 bg-white p-0.5 shrink-0 shadow-sm"
                            referrerPolicy="no-referrer"
                          />
                          <span>
                            <strong className="font-medium text-[#422F2E]">Hypoallergenic Silks:</strong> Seamless premium double-lining to keep your little birds absolutely comfortable and itch-free.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </ScrollReveal>

                  {/* Aesthetic Showcase Collage */}
                  <ScrollReveal direction="right" className="w-full">
                    <div className="relative aspect-[4/3] w-full bg-[#FFF0EE] border border-[#F5E1DF] rounded-[32px] overflow-hidden shadow-md">
                      <img
                        src="/assets/images/kids_flatlay_apparel_1784066714685.jpg"
                        alt="Exquisite kids traditional ethnic wear details"
                        className="w-full h-full object-cover brightness-[0.98]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-[#FFF8F7]/10 mix-blend-color" />
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </section>

            {/* Curated Kids Lookbook */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ScrollReveal>
                <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
                  <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-semibold">Seasonal Showcase</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#38201E]">The Little Birdss Lookbook</h3>
                  <p className="text-xs text-[#8C716F] font-sans tracking-wide">Capturing precious, timeless celebratory moments in premium designer wear.</p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <ScrollReveal delay={0} direction="up">
                  <div className="group bg-white border border-[#F5E1DF] rounded-[32px] overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <div className="aspect-square overflow-hidden relative shrink-0">
                      <img 
                        src="/assets/images/kids_traditional_kurta_1784066681814.jpg" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        alt="The Festive Prince - Silk Kurta Set" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[9px] font-sans tracking-widest uppercase text-[#F1A499]">Boy Festive Collection</span>
                        <p className="text-xs text-[#422F2E] font-serif italic">The Festive Prince</p>
                      </div>
                      <p className="text-[11px] text-[#6B514F] font-sans leading-relaxed font-light">An elegant hand-embroidered raw silk kurta set crafted for comfort and royal grace.</p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={120} direction="up">
                  <div className="group bg-white border border-[#F5E1DF] rounded-[32px] overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <div className="aspect-square overflow-hidden relative shrink-0">
                      <img 
                        src="/assets/images/kids_traditional_anarkali_1784066698168.jpg" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        alt="The Pastel Princess - Chanderi Anarkali" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[9px] font-sans tracking-widest uppercase text-[#F1A499]">Girl Festive Collection</span>
                        <p className="text-xs text-[#422F2E] font-serif italic">The Pastel Princess</p>
                      </div>
                      <p className="text-[11px] text-[#6B514F] font-sans leading-relaxed font-light">Ethereal soft peach Chanderi silk with delicate golden laces and organic cambric lining.</p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={240} direction="up">
                  <div className="group bg-white border border-[#F5E1DF] rounded-[32px] overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <div className="aspect-square overflow-hidden relative shrink-0">
                      <img 
                        src="/assets/images/kids_ethnic_portrait_1784066735257.jpg" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        alt="The Royal Heirloom - Velvet Sherwani" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[9px] font-sans tracking-widest uppercase text-[#F1A499]">Special Occasions</span>
                        <p className="text-xs text-[#422F2E] font-serif italic">The Royal Heirloom</p>
                      </div>
                      <p className="text-[11px] text-[#6B514F] font-sans leading-relaxed font-light">Plush micro-velvet sherwani adorned with handcrafted luxury gold tilla work.</p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </section>

            {/* Social Grid / Community Section */}
            <section className="bg-white py-16 border-t border-[#F5E1DF] overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <ScrollReveal>
                  <div className="space-y-3 max-w-xl mx-auto">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#E08B81] mx-auto fill-current">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.024-5.122-2.887-6.989-1.864-1.865-4.343-2.89-6.984-2.891-5.439 0-9.865 4.413-9.869 9.865-.001 1.761.472 3.479 1.368 5.011l-.974 3.562 3.661-.96zm10.742-6.52c-.29-.145-1.714-.847-1.979-.942-.264-.096-.457-.145-.649.145-.192.29-.744.943-.912 1.134-.167.192-.335.216-.625.071-.29-.145-1.226-.452-2.335-1.441-.863-.77-1.446-1.72-1.616-2.011-.17-.29-.018-.447.127-.591.13-.13.29-.34.435-.508.145-.168.193-.29.29-.482.097-.192.048-.361-.024-.506-.073-.145-.649-1.564-.889-2.143-.234-.564-.471-.487-.649-.496-.167-.008-.361-.01-.554-.01s-.506.072-.77.361c-.264.29-1.011.989-1.011 2.411 0 1.422 1.035 2.793 1.18 2.987.145.193 2.036 3.111 4.931 4.364.688.298 1.226.476 1.644.609.692.22 1.321.19 1.819.115.553-.083 1.714-.7 1.957-1.378.243-.678.243-1.258.17-1.378-.072-.12-.264-.192-.554-.337z"/>
                    </svg>
                    <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-semibold">Join the Flock</span>
                    <h3 className="font-serif text-3xl font-light text-[#38201E]">Shared Whispers</h3>
                    <p className="text-xs text-[#6B514F] font-sans leading-relaxed max-w-sm mx-auto">
                      We love seeing our little birds grow up. Share your magical family moments with us on WhatsApp **{STORE_INFO.whatsapp}** to be featured in our heirloom gallery.
                    </p>
                    <a
                      href={STORE_INFO.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs font-sans tracking-widest uppercase text-[#E08B81] font-semibold hover:text-[#422F2E] transition-colors mt-2"
                    >
                      <span>Connect on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </ScrollReveal>
              </div>
            </section>

            {/* Testimonials Review Slider */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ScrollReveal>
                <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
                  <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-semibold">Client Love</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#38201E]">Parental Endorsements</h3>
                  <p className="text-xs text-[#8C716F] font-sans tracking-wide">Read about the premium luxury organic linen experiences.</p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {REVIEWS.map((review, index) => (
                  <ScrollReveal key={review.id} delay={index * 120} direction="up" className="h-full">
                    <div className="bg-white border border-[#F5E1DF] p-8 space-y-4 rounded-[32px] hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-sm font-medium text-[#422F2E]">{review.userName}</span>
                          <span className="text-[10px] font-sans text-[#8C716F]">{review.date}</span>
                        </div>
                        <div className="flex text-[#F1A499]">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-sm">★</span>
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-[#6B514F] font-sans leading-relaxed font-light">"{review.comment}"</p>
                      </div>
                      {review.verified && (
                        <span className="inline-flex items-center text-[9px] font-sans uppercase tracking-widest text-[#E08B81] font-bold mt-4">
                          ✓ Verified Purchase
                        </span>
                      )}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: CATEGORY & SHOP PAGES */}
        {(activeSection === 'shop' || activeSection === 'casual-wear' || activeSection === 'festive' || activeSection === 'wedding') && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 space-y-12">
            
            {/* Header section */}
            {(() => {
              let tag = "E-Commerce Atelier";
              let title = "Shop All Collections";
              let desc = "Filter and browse our catalog of timeless, sustainable heirloom childrenswear and whimsical accessories.";

              if (activeSection === 'casual-wear') {
                tag = "Daily Splendor";
                title = "Casual Wear Atelier";
                desc = "Explore our pre-washed, chemical-free organic cotton lawn and hand-loomed flax linen creations designed for breezy, irritation-free days.";
              } else if (activeSection === 'festive') {
                tag = "Celebratory Magic";
                title = "Festive & Party Wear";
                desc = "Dazzle in timeless hand-done tilla, gota patti, and mirror-work embellishments woven onto luxury raw silk and fine Chanderi cotton-silk.";
              } else if (activeSection === 'wedding') {
                tag = "Majestic Royal Heritage";
                title = "Heirloom Wedding Collection";
                desc = "Discover majestic micro-velvet sherwanis, heavy pure-ply jamawar silken coats, and layered bridal-grade organza lehengas handcrafted by master artisans.";
              }

              return (
                <div className="text-center space-y-4 max-w-xl mx-auto animate-fade-in">
                  <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-semibold">
                    {tag}
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wide text-[#38201E]">
                    {title}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B514F] font-sans leading-relaxed max-w-sm mx-auto font-light">
                    {desc}
                  </p>
                </div>
              );
            })()}

            {/* Filter, Search & Controls Bar */}
            <div className="bg-white border border-[#F5E1DF] p-6 rounded-[32px] flex flex-col gap-6 shadow-sm animate-fade-in-up">
              
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                {/* Category Filter Tabs - only shown on Shop All view */}
                {activeSection === 'shop' ? (
                  <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 lg:pb-0">
                    {CATEGORIES.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          setSelectedCategory(category.id);
                          setSelectedSubcategory('all');
                        }}
                        className={`px-4 py-2 text-xs font-sans tracking-wider transition-all duration-300 focus:outline-none hover-trigger rounded-full ${
                          selectedCategory === category.id
                            ? 'bg-[#E08B81] text-white font-medium shadow-md shadow-[#E08B81]/10'
                            : 'bg-[#FFF8F7] border border-[#F5E1DF] text-[#6B514F] hover:border-[#E08B81] hover:text-[#E08B81]'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-sans tracking-[0.25em] uppercase text-[#C58B70] font-semibold bg-[#FFF8F7] px-3.5 py-1.5 rounded-full border border-[#F5E1DF]">
                      {activeSection === 'casual-wear' ? 'Casual Wear Collection' : activeSection === 'festive' ? 'Festive Collection' : 'Wedding Collection'}
                    </span>
                  </div>
                )}

                {/* Search, Sort and Filters Row */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                  
                  {/* Search Bar Input */}
                  <div className="relative w-full sm:w-64">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search collections..."
                      className="w-full pl-10 pr-5 py-2.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                    />
                    <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#8C716F] stroke-[1.5]" />
                  </div>

                   {/* Sort dropdown selector */}
                  <div className="flex items-center space-x-2 shrink-0">
                    <SlidersHorizontal className="w-4 h-4 text-[#E08B81] stroke-[1.5]" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-2.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full cursor-pointer"
                    >
                      <option value="featured">Default Featured</option>
                      <option value="ratings">Average Ratings</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Subcategories Row */}
              {(() => {
                const activeCatObj = CATEGORIES.find((c) => c.id === selectedCategory);
                const hasSubs = activeCatObj && 'subcategories' in activeCatObj && Array.isArray(activeCatObj.subcategories);
                if (!hasSubs) return null;
                return (
                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#F5E1DF]/40 animate-fade-in-up">
                    <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#8C716F] mr-2">
                      Sub-Collections:
                    </span>
                    <button
                      onClick={() => setSelectedSubcategory('all')}
                      className={`px-3.5 py-1.5 text-[11px] font-sans tracking-wider transition-all duration-300 focus:outline-none rounded-full ${
                        selectedSubcategory === 'all'
                          ? 'bg-[#E08B81]/10 text-[#E08B81] border border-[#E08B81]/20 font-medium'
                          : 'bg-white border border-[#F5E1DF] text-[#8C716F] hover:border-[#E08B81] hover:text-[#E08B81]'
                      }`}
                    >
                      All {activeCatObj.name}
                    </button>
                    {activeCatObj.subcategories.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-3.5 py-1.5 text-[11px] font-sans tracking-wider transition-all duration-300 focus:outline-none rounded-full ${
                          selectedSubcategory === sub.id
                            ? 'bg-[#E08B81]/10 text-[#E08B81] border border-[#E08B81]/20 font-medium'
                            : 'bg-white border border-[#F5E1DF] text-[#8C716F] hover:border-[#E08B81] hover:text-[#E08B81]'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                );
              })()}

            </div>

             {/* Product count and helper summary */}
             <div className="flex justify-between items-center text-xs text-[#8C716F] font-sans">
               <span>Showing {sortedProducts.length} of {activeProducts.length} heirloom creations</span>
               {((activeSection === 'shop' && selectedCategory !== 'all') || selectedSubcategory !== 'all') && (
                 <button
                   onClick={() => {
                     if (activeSection === 'shop') {
                       setSelectedCategory('all');
                     }
                     setSelectedSubcategory('all');
                   }}
                   className="text-[#E08B81] hover:underline focus:outline-none"
                 >
                   Clear all filters
                 </button>
               )}
             </div>
 
             {/* Main Products Grid */}
             {sortedProducts.length === 0 ? (
               <div className="py-24 text-center space-y-4">
                 <p className="font-serif text-lg text-[#422F2E]">No heirloom pieces found</p>
                 <p className="text-xs text-[#8C716F] font-sans max-w-[30ch] mx-auto leading-relaxed">
                   We couldn't find matches for "{searchQuery}". Try modifying your search term or picking another category.
                 </p>
                 <button
                   onClick={() => {
                     setSearchQuery('');
                     if (activeSection === 'shop') {
                       setSelectedCategory('all');
                     }
                     setSelectedSubcategory('all');
                   }}
                   className="px-6 py-2.5 bg-[#E08B81] text-white hover:bg-[#C9766D] text-xs font-sans tracking-widest uppercase rounded-full"
                 >
                   Reset all filters
                 </button>
               </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {sortedProducts.map((product, index) => (
                  <ScrollReveal key={product.id} delay={(index % 4) * 80} direction="up" className="h-full">
                    <ProductCard
                      product={product}
                      onProductClick={setSelectedProduct}
                    />
                  </ScrollReveal>
                ))}
              </div>
            )}

            {/* Custom order prompt block */}
            <ScrollReveal>
              <div className="bg-white border border-[#F5E1DF] p-10 rounded-[32px] text-center space-y-4 shadow-sm">
                <span className="text-[10px] font-sans tracking-[0.25em] uppercase text-[#F1A499] font-semibold">Custom Atelier Specifications</span>
                <h3 className="font-serif text-xl text-[#38201E]">Looking for a bespoke fit or unique sleeve stitch?</h3>
                <p className="text-xs text-[#6B514F] font-sans max-w-xl mx-auto leading-relaxed">
                  We accommodate adjustments for length, color variations, custom embroidered names, and specialized fabric requirements. Simply contact us or DM us on Instagram with your design dream.
                </p>
                <button
                  onClick={() => setActiveSection('contact')}
                  className="px-8 py-3.5 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs font-sans tracking-widest uppercase transition-all rounded-full shadow-lg shadow-[#E08B81]/15"
                >
                  Inquire About Custom Stitches
                </button>
              </div>
            </ScrollReveal>

          </div>
        )}

        {/* VIEW 3: OUR STORY (ABOUT) */}
        {activeSection === 'about' && <About />}

        {/* VIEW 4: CONTACT PAGE */}
        {activeSection === 'contact' && <Contact />}

        {/* VIEW 5: WOOCOMMERCE SYNC CENTER */}
        {activeSection === 'woocommerce' && (
          <WooCommerceHub 
            onImportProducts={handleImportWooProducts}
            onResetProducts={handleResetWooProducts}
            isUsingWooProducts={isUsingWooProducts}
          />
        )}

        {/* VIEW 6: ATELIER ADMIN CONTROL PANEL */}
        {activeSection === 'admin' && (
          <AtelierAdmin
            onCatalogChange={handleCatalogChange}
            products={activeProducts}
          />
        )}

        {/* VIEW 7: HEIRLOOM ORDER STATUS TRACKER */}
        {activeSection === 'tracker' && <OrderStatusTracker />}

      </main>

      {/* Global Animated 3D Immersive Brand Footer */}
      <ThreeDFooter setActiveSection={setActiveSection} />

      {/* Shopping Cart Drawer slide-over */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={handleClearCart}
      />

      {/* Product Detail Modal/Overlay */}
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onWhatsAppInquiry={handleWhatsAppInquiry}
        />
      )}

    </div>
  );
}
