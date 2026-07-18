import React from 'react';
import { ShoppingBag, Instagram, Send, Menu, X, Sparkles } from 'lucide-react';
import { ActiveSection } from '../types';
import { STORE_INFO } from '../data';

interface HeaderProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
  cartCount: number;
  setIsCartOpen: (open: boolean) => void;
}

export default function Header({
  activeSection,
  setActiveSection,
  cartCount,
  setIsCartOpen,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  
  // Header Contact Us Form states
  const [isContactModalOpen, setIsContactModalOpen] = React.useState(false);
  const [contactSubmitted, setContactSubmitted] = React.useState(false);
  const [contactForm, setContactForm] = React.useState({
    name: '',
    email: '',
    instagram: '',
    subject: 'general',
    message: '',
  });

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setIsContactModalOpen(false);
      setContactForm({
        name: '',
        email: '',
        instagram: '',
        subject: 'general',
        message: '',
      });
    }, 2500);
  };

  const navItems: { label: string; value: ActiveSection }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Shop All', value: 'shop' },
    { label: 'Track Order', value: 'tracker' },
    { label: 'Our Story', value: 'about' },
    { label: 'Contact', value: 'contact' },
  ];

  const isHeaderActive = isScrolled || mobileMenuOpen || activeSection !== 'home';

  return (
    <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
      isHeaderActive
        ? 'glass-nav py-2 shadow-sm' 
        : 'bg-transparent border-b border-transparent py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Name */}
          <button
            onClick={() => {
              setActiveSection('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center space-x-3 focus:outline-none hover-trigger group"
          >
            {/* Elegant Continuous-line Luxury Bird Logo */}
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center logo-bird-container">
              <svg
                viewBox="0 0 100 100"
                className={`w-full h-full fill-none stroke-[1.5] transition-colors duration-300 logo-bird-svg ${
                  isHeaderActive
                    ? 'stroke-[#E08B81] group-hover:stroke-[#422F2E]'
                    : 'stroke-[#FFF8F7] group-hover:stroke-white drop-shadow-sm'
                }`}
              >
                {/* Crown Accent */}
                <path
                  d="M 40 22 L 50 28 L 60 22 L 56 32 L 44 32 Z"
                  className="fill-current opacity-80"
                />
                {/* Royal Geometric Bird Motif */}
                <path
                  d="M 22 52 C 32 32, 45 37, 50 57 C 55 37, 68 32, 78 52 C 68 67, 60 62, 50 82 C 40 62, 32 67, 22 52 Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Sparkle details */}
                <circle cx="50" cy="46" r="1.5" className="fill-current" />
                <path d="M 16 44 L 19 47 L 16 50 L 13 47 Z" className="fill-current" />
                <path d="M 84 44 L 87 47 L 84 50 L 81 47 Z" className="fill-current" />
              </svg>
            </div>
            <div className="flex flex-col items-start text-left">
              <span className={`font-serif text-lg sm:text-2xl font-medium tracking-[0.15em] transition-colors duration-300 leading-none ${
                isHeaderActive
                  ? 'text-[#422F2E] group-hover:text-[#E08B81]'
                  : 'text-[#FFF8F7] group-hover:text-white drop-shadow-sm'
              }`}>
                LITTLE BIRDSS
              </span>
              <span className={`text-[8px] sm:text-[9px] font-sans tracking-[0.4em] uppercase mt-0.5 pl-0.5 transition-colors duration-300 leading-none ${
                isHeaderActive
                  ? 'text-[#E08B81]'
                  : 'text-[#FFF8F7]/85 drop-shadow-sm'
              }`}>
                Pakistan
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => {
              const isShop = item.value === 'shop';
              const isActive = activeSection === item.value || (isShop && ['casual-wear', 'festive', 'wedding'].includes(activeSection));
              
              if (isShop) {
                return (
                  <div key={item.value} className="relative group py-2">
                    <button
                      onClick={() => setActiveSection('shop')}
                      className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 relative py-1 focus:outline-none hover-trigger flex items-center gap-1 ${
                        isActive
                          ? (isHeaderActive ? 'text-[#E08B81] font-semibold' : 'text-white font-semibold drop-shadow-sm')
                          : (isHeaderActive ? 'text-[#8C716F] hover:text-[#E08B81]' : 'text-[#FFF8F7]/80 hover:text-white drop-shadow-sm')
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                      {isActive && (
                        <span className={`absolute bottom-0 left-0 w-full h-[1px] animate-fade-in-up ${
                          isHeaderActive ? 'bg-[#E08B81]' : 'bg-[#FFF8F7]'
                        }`} />
                      )}
                    </button>
                    
                    {/* Hover Dropdown */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 hidden group-hover:block z-50">
                      <div className="w-56 bg-white border border-[#F5E1DF] shadow-xl rounded-2xl p-2.5 animate-fade-in-up">
                        <button
                          onClick={() => setActiveSection('shop')}
                          className={`w-full text-left px-4 py-2.5 rounded-xl font-sans text-[11px] uppercase tracking-wider transition-colors ${
                            activeSection === 'shop' ? 'bg-[#FFF8F7] text-[#E08B81] font-medium' : 'text-[#6B514F] hover:bg-[#FFF8F7] hover:text-[#E08B81]'
                          }`}
                        >
                          Shop All Collections
                        </button>
                        <div className="h-[1px] bg-[#F5E1DF] my-1 mx-3" />
                        <button
                          onClick={() => setActiveSection('casual-wear')}
                          className={`w-full text-left px-4 py-2.5 rounded-xl font-sans text-[11px] uppercase tracking-wider transition-colors ${
                            activeSection === 'casual-wear' ? 'bg-[#FFF8F7] text-[#E08B81] font-medium' : 'text-[#6B514F] hover:bg-[#FFF8F7] hover:text-[#E08B81]'
                          }`}
                        >
                          Casual Wear
                        </button>
                        <button
                          onClick={() => setActiveSection('festive')}
                          className={`w-full text-left px-4 py-2.5 rounded-xl font-sans text-[11px] uppercase tracking-wider transition-colors ${
                            activeSection === 'festive' ? 'bg-[#FFF8F7] text-[#E08B81] font-medium' : 'text-[#6B514F] hover:bg-[#FFF8F7] hover:text-[#E08B81]'
                          }`}
                        >
                          Festive Wear
                        </button>
                        <button
                          onClick={() => setActiveSection('wedding')}
                          className={`w-full text-left px-4 py-2.5 rounded-xl font-sans text-[11px] uppercase tracking-wider transition-colors ${
                            activeSection === 'wedding' ? 'bg-[#FFF8F7] text-[#E08B81] font-medium' : 'text-[#6B514F] hover:bg-[#FFF8F7] hover:text-[#E08B81]'
                          }`}
                        >
                          Wedding & Festive
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.value}
                  onClick={() => setActiveSection(item.value)}
                  className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 relative py-1 focus:outline-none hover-trigger ${
                    isActive
                      ? (isHeaderActive ? 'text-[#E08B81] font-semibold' : 'text-white font-semibold drop-shadow-sm')
                      : (isHeaderActive ? 'text-[#8C716F] hover:text-[#E08B81]' : 'text-[#FFF8F7]/80 hover:text-white drop-shadow-sm')
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className={`absolute bottom-0 left-0 w-full h-[1px] animate-fade-in-up ${
                      isHeaderActive ? 'bg-[#E08B81]' : 'bg-[#FFF8F7]'
                    }`} />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right side controls: Instagram link, Cart toggle, Contact modal, Mobile menu toggle */}
          <div className="flex items-center space-x-4">
            
            {/* Atelier Admin Trigger Button */}
            <button
              onClick={() => setActiveSection('admin')}
              className={`hidden md:inline-flex items-center space-x-1 px-4.5 py-2.5 text-[10px] font-sans tracking-widest uppercase font-semibold border rounded-full transition-all duration-300 hover-trigger focus:outline-none ${
                activeSection === 'admin'
                  ? 'bg-[#E08B81] text-white border-[#E08B81]'
                  : isHeaderActive
                    ? 'border-[#8C716F]/20 text-[#8C716F] hover:border-[#E08B81]/40 hover:text-[#E08B81]'
                    : 'border-[#FFF8F7]/20 text-[#FFF8F7] hover:bg-white/10 hover:border-white'
              }`}
            >
              <svg className="w-3 h-3 stroke-[2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Admin Panel</span>
            </button>

            {/* Contact Us Form Trigger Button */}
            <button
              onClick={() => setIsContactModalOpen(true)}
              className={`hidden sm:inline-block px-5 py-2.5 text-[10px] font-sans tracking-widest uppercase font-semibold border rounded-full transition-all duration-300 hover-trigger focus:outline-none ${
                isHeaderActive
                  ? 'border-[#E08B81]/30 text-[#E08B81] hover:bg-[#E08B81] hover:text-white'
                  : 'border-[#FFF8F7]/30 text-[#FFF8F7] hover:bg-[#FFF8F7] hover:text-[#422F2E] hover:border-white'
              }`}
            >
              Contact Us
            </button>
            
            {/* WhatsApp Chat Redirection Icon */}
            <a
              href={STORE_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact us on WhatsApp"
              className={`p-2 transition-colors duration-300 hover-trigger hidden sm:inline-block ${
                isHeaderActive
                  ? 'text-[#8C716F] hover:text-[#E08B81]'
                  : 'text-[#FFF8F7]/90 hover:text-white'
              }`}
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.024-5.122-2.887-6.989-1.864-1.865-4.343-2.89-6.984-2.891-5.439 0-9.865 4.413-9.869 9.865-.001 1.761.472 3.479 1.368 5.011l-.974 3.562 3.661-.96zm10.742-6.52c-.29-.145-1.714-.847-1.979-.942-.264-.096-.457-.145-.649.145-.192.29-.744.943-.912 1.134-.167.192-.335.216-.625.071-.29-.145-1.226-.452-2.335-1.441-.863-.77-1.446-1.72-1.616-2.011-.17-.29-.018-.447.127-.591.13-.13.29-.34.435-.508.145-.168.193-.29.29-.482.097-.192.048-.361-.024-.506-.073-.145-.649-1.564-.889-2.143-.234-.564-.471-.487-.649-.496-.167-.008-.361-.01-.554-.01s-.506.072-.77.361c-.264.29-1.011.989-1.011 2.411 0 1.422 1.035 2.793 1.18 2.987.145.193 2.036 3.111 4.931 4.364.688.298 1.226.476 1.644.609.692.22 1.321.19 1.819.115.553-.083 1.714-.7 1.957-1.378.243-.678.243-1.258.17-1.378-.072-.12-.264-.192-.554-.337z"/>
              </svg>
            </a>

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Cart"
              className={`relative p-2 transition-colors duration-300 hover-trigger focus:outline-none ${
                isHeaderActive
                  ? 'text-[#8C716F] hover:text-[#E08B81]'
                  : 'text-[#FFF8F7]/90 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F1A499] text-[#FFF8F7] text-[10px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none md:hidden transition-colors duration-300 ${
                isHeaderActive
                  ? 'text-[#8C716F] hover:text-[#422F2E]'
                  : 'text-[#FFF8F7]/90 hover:text-white'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav absolute top-20 left-0 w-full border-t border-black/5 animate-fade-in-up shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-4 flex flex-col items-center bg-[#FFF8F7]">
            {navItems.map((item) => {
              const isShop = item.value === 'shop';
              const isCurrentActive = activeSection === item.value || (isShop && ['casual-wear', 'festive', 'wedding'].includes(activeSection));
              
              return (
                <div key={item.value} className="w-full flex flex-col items-center">
                  <button
                    onClick={() => {
                      if (!isShop) {
                        setActiveSection(item.value);
                        setMobileMenuOpen(false);
                      }
                    }}
                    className={`font-sans text-xs tracking-widest uppercase w-full py-2.5 text-center transition-all focus:outline-none ${
                      isCurrentActive
                        ? 'text-[#E08B81] font-semibold bg-[#E08B81]/5 rounded-md'
                        : 'text-[#8C716F] hover:text-[#422F2E]'
                    }`}
                  >
                    {item.label}
                  </button>
                  
                  {isShop && (
                    <div className="flex flex-col gap-1 w-full pl-4 pr-4 py-2 mt-1 bg-black/[0.02] rounded-xl border border-black/[0.03]">
                      <button
                        onClick={() => {
                          setActiveSection('shop');
                          setMobileMenuOpen(false);
                        }}
                        className={`font-sans text-[11px] tracking-wider uppercase py-2 text-center transition-all focus:outline-none rounded-md ${
                          activeSection === 'shop'
                            ? 'text-[#E08B81] font-semibold bg-[#E08B81]/10'
                            : 'text-[#8C716F]'
                        }`}
                      >
                        Shop All Collections
                      </button>
                      <button
                        onClick={() => {
                          setActiveSection('casual-wear');
                          setMobileMenuOpen(false);
                        }}
                        className={`font-sans text-[11px] tracking-wider uppercase py-2 text-center transition-all focus:outline-none rounded-md ${
                          activeSection === 'casual-wear'
                            ? 'text-[#E08B81] font-semibold bg-[#E08B81]/10'
                            : 'text-[#8C716F]'
                        }`}
                      >
                        Casual Wear
                      </button>
                      <button
                        onClick={() => {
                          setActiveSection('festive');
                          setMobileMenuOpen(false);
                        }}
                        className={`font-sans text-[11px] tracking-wider uppercase py-2 text-center transition-all focus:outline-none rounded-md ${
                          activeSection === 'festive'
                            ? 'text-[#E08B81] font-semibold bg-[#E08B81]/10'
                            : 'text-[#8C716F]'
                        }`}
                      >
                        Festive Wear
                      </button>
                      <button
                        onClick={() => {
                          setActiveSection('wedding');
                          setMobileMenuOpen(false);
                        }}
                        className={`font-sans text-[11px] tracking-wider uppercase py-2 text-center transition-all focus:outline-none rounded-md ${
                          activeSection === 'wedding'
                            ? 'text-[#E08B81] font-semibold bg-[#E08B81]/10'
                            : 'text-[#8C716F]'
                        }`}
                      >
                        Wedding & Festive
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
            
            <div className="h-[1px] bg-black/5 w-1/2 my-2" />
            
            <div className="flex flex-col items-center space-y-3 w-full max-w-[240px]">
              <button
                onClick={() => {
                  setActiveSection('admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 bg-transparent border border-[#F5E1DF] text-[#8C716F] text-[10px] tracking-widest uppercase font-semibold rounded-full hover:bg-black/5 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <svg className="w-3.5 h-3.5 stroke-[2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Atelier Admin Portal</span>
              </button>

              <button
                onClick={() => {
                  setIsContactModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 bg-[#E08B81] text-white text-[10px] tracking-widest uppercase font-semibold rounded-full shadow-md hover:bg-[#C9766D] transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Quick Contact Us</span>
              </button>

              <a
                href={STORE_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 font-sans text-xs tracking-widest uppercase text-[#8C716F] hover:text-[#E08B81] py-2 w-full"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.024-5.122-2.887-6.989-1.864-1.865-4.343-2.89-6.984-2.891-5.439 0-9.865 4.413-9.869 9.865-.001 1.761.472 3.479 1.368 5.011l-.974 3.562 3.661-.96zm10.742-6.52c-.29-.145-1.714-.847-1.979-.942-.264-.096-.457-.145-.649.145-.192.29-.744.943-.912 1.134-.167.192-.335.216-.625.071-.29-.145-1.226-.452-2.335-1.441-.863-.77-1.446-1.72-1.616-2.011-.17-.29-.018-.447.127-.591.13-.13.29-.34.435-.508.145-.168.193-.29.29-.482.097-.192.048-.361-.024-.506-.073-.145-.649-1.564-.889-2.143-.234-.564-.471-.487-.649-.496-.167-.008-.361-.01-.554-.01s-.506.072-.77.361c-.264.29-1.011.989-1.011 2.411 0 1.422 1.035 2.793 1.18 2.987.145.193 2.036 3.111 4.931 4.364.688.298 1.226.476 1.644.609.692.22 1.321.19 1.819.115.553-.083 1.714-.7 1.957-1.378.243-.678.243-1.258.17-1.378-.072-.12-.264-.192-.554-.337z"/>
                </svg>
                <span>WhatsApp Contact</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Premium Glassmorphic Contact Us Modal Overlay */}
      {isContactModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-md z-50 flex items-center justify-center p-4 transition-all duration-500 animate-fade-in">
          <div className="bg-[#FFF8F7] border border-[#F5E1DF] rounded-[32px] w-full max-w-lg p-6 sm:p-8 shadow-2xl relative overflow-hidden animate-fade-in-up">
            
            {/* Close Button */}
            <button
              onClick={() => {
                setIsContactModalOpen(false);
                setContactSubmitted(false);
              }}
              className="absolute top-5 right-5 p-2 bg-black/5 hover:bg-black/10 rounded-full transition-all text-[#422F2E] focus:outline-none hover-trigger"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {contactSubmitted ? (
              <div className="py-12 text-center space-y-4 flex flex-col items-center animate-fade-in-up">
                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full">
                  <Send className="w-8 h-8 animate-bounce" />
                </div>
                <h3 className="font-serif text-xl text-[#422F2E] font-light">Message Sent Beautifully</h3>
                <p className="text-xs text-[#6B514F] font-sans leading-relaxed max-w-[28ch] mx-auto">
                  Our handcraft design studio has received your correspondence. We will respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="space-y-1">
                  <span className="text-[9px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-semibold">
                    Get In Touch
                  </span>
                  <h3 className="font-serif text-2xl text-[#38201E] font-light flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#E08B81]" /> Drop Us A Note
                  </h3>
                  <p className="text-[11px] text-[#8C716F] font-sans">
                    Have custom sizing or embroidery queries? Send us a direct message.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                      Your Name <span className="text-[#F1A499]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={handleContactChange}
                      placeholder="Fatima Ali"
                      className="w-full px-4 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                      Your Email <span className="text-[#F1A499]">*</span>
                    </label>
                    <input
                      type="type"
                      name="email"
                      required
                      value={contactForm.email}
                      onChange={handleContactChange}
                      placeholder="fatima@gmail.com"
                      className="w-full px-4 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* WhatsApp */}
                    <div className="space-y-1">
                      <label className="block text-[9px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                        WhatsApp Number
                      </label>
                      <input
                        type="text"
                        name="instagram"
                        value={contactForm.instagram}
                        onChange={handleContactChange}
                        placeholder="e.g. 03486516904"
                        className="w-full px-4 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                      />
                    </div>

                    {/* Topic */}
                    <div className="space-y-1">
                      <label className="block text-[9px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                        Topic
                      </label>
                      <select
                        name="subject"
                        value={contactForm.subject}
                        onChange={handleContactChange}
                        className="w-full px-4 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full appearance-none cursor-pointer"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="stitching">Custom Measurements</option>
                        <option value="gifting">Heirloom Gifting Chest</option>
                        <option value="collab">Collaborations</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                      Your Message <span className="text-[#F1A499]">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={3}
                      value={contactForm.message}
                      onChange={handleContactChange}
                      placeholder="Tell us about the dream piece you wish to weave..."
                      className="w-full px-4 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 resize-none rounded-[16px]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3 bg-[#E08B81] hover:bg-[#C9766D] text-white text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none hover-trigger rounded-full shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Handcrafted Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
