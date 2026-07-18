import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Send, Sparkles } from 'lucide-react';
import { STORE_INFO } from '../data';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    instagram: '',
    subject: 'general',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate real submission
    setFormSubmitted(true);
    setTimeout(() => {
      // Clean form after a delay
      setFormData({
        name: '',
        email: '',
        instagram: '',
        subject: 'general',
        message: '',
      });
    }, 2000);
  };

  return (
    <section className="bg-[#FFF8F7] pt-32 pb-20 sm:pt-36 sm:pb-28 border-t border-[#F5E1DF]/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Column 1: Contact Details / Social Links */}
          <ScrollReveal direction="left" className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-[#F1A499] font-semibold">
                Get In Touch
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extralight tracking-wide text-[#38201E] leading-tight">
                Connect With <br />Our Nest
              </h2>
              <p className="text-xs sm:text-sm text-[#6B514F] font-sans leading-relaxed max-w-sm">
                Have questions about custom embroidery, specific sizing, or looking for bespoke gifting options? Drop us a line or inquire directly on WhatsApp.
              </p>
            </div>

            <div className="space-y-6">
              
              {/* WhatsApp Contact Detail */}
              <a
                href={STORE_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-5 bg-white border border-[#F5E1DF] hover:border-[#E08B81]/50 transition-all duration-300 rounded-[28px] hover-trigger shadow-sm"
              >
                <div className="p-3 bg-[#FFF8F7] rounded-full text-[#E08B81] border border-[#F5E1DF] shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.024-5.122-2.887-6.989-1.864-1.865-4.343-2.89-6.984-2.891-5.439 0-9.865 4.413-9.869 9.865-.001 1.761.472 3.479 1.368 5.011l-.974 3.562 3.661-.96zm10.742-6.52c-.29-.145-1.714-.847-1.979-.942-.264-.096-.457-.145-.649.145-.192.29-.744.943-.912 1.134-.167.192-.335.216-.625.071-.29-.145-1.226-.452-2.335-1.441-.863-.77-1.446-1.72-1.616-2.011-.17-.29-.018-.447.127-.591.13-.13.29-.34.435-.508.145-.168.193-.29.29-.482.097-.192.048-.361-.024-.506-.073-.145-.649-1.564-.889-2.143-.234-.564-.471-.487-.649-.496-.167-.008-.361-.01-.554-.01s-.506.072-.77.361c-.264.29-1.011.989-1.011 2.411 0 1.422 1.035 2.793 1.18 2.987.145.193 2.036 3.111 4.931 4.364.688.298 1.226.476 1.644.609.692.22 1.321.19 1.819.115.553-.083 1.714-.7 1.957-1.378.243-.678.243-1.258.17-1.378-.072-.12-.264-.192-.554-.337z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#422F2E]">Direct Chat on WhatsApp</h4>
                  <p className="text-xs text-[#8C716F] font-sans mt-0.5">{STORE_INFO.whatsapp}</p>
                </div>
              </a>

              {/* WhatsApp Support Detail */}
              <a
                href={STORE_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-5 bg-white border border-[#F5E1DF] hover:border-[#E08B81]/50 transition-all duration-300 rounded-[28px] hover-trigger shadow-sm"
              >
                <div className="p-3 bg-[#FFF8F7] rounded-full text-[#E08B81] border border-[#F5E1DF] shrink-0">
                  <Phone className="w-5 h-5 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#422F2E]">WhatsApp Call Support</h4>
                  <p className="text-xs text-[#8C716F] font-sans mt-0.5">{STORE_INFO.whatsapp}</p>
                </div>
              </a>

              {/* Email Detail */}
              <div className="flex items-center space-x-4 p-5 bg-white border border-[#F5E1DF] rounded-[28px] shadow-sm">
                <div className="p-3 bg-[#FFF8F7] rounded-full text-[#E08B81] border border-[#F5E1DF] shrink-0">
                  <Mail className="w-5 h-5 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#422F2E]">Email Correspondence</h4>
                  <p className="text-xs text-[#8C716F] font-sans mt-0.5">{STORE_INFO.email}</p>
                </div>
              </div>

              {/* Boutique Coordinates */}
              <div className="flex items-center space-x-4 p-5 bg-white border border-[#F5E1DF] rounded-[28px] shadow-sm">
                <div className="p-3 bg-[#FFF8F7] rounded-full text-[#E08B81] border border-[#F5E1DF] shrink-0">
                  <MapPin className="w-5 h-5 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#422F2E]">Design Studio Location</h4>
                  <p className="text-xs text-[#8C716F] font-sans mt-0.5">{STORE_INFO.address}</p>
                </div>
              </div>

            </div>
          </ScrollReveal>

          {/* Column 2: Elegant Form Card */}
          <ScrollReveal direction="right" className="lg:col-span-7 w-full">
            <div className="bg-white p-8 sm:p-10 border border-[#F5E1DF] rounded-[32px] shadow-sm relative overflow-hidden">
              
              {formSubmitted ? (
                <div className="py-16 text-center space-y-4 flex flex-col items-center animate-fade-in-up">
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full">
                    <Send className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-xl text-[#422F2E]">Message Sent Beautifully</h3>
                  <p className="text-xs text-[#6B514F] font-sans leading-relaxed max-w-[26ch] mx-auto">
                    Our customer care team has received your inquiry and will revert to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-6 py-3 bg-[#F1A499] text-white text-[10px] tracking-widest uppercase font-sans hover:bg-[#E08B81] transition-all rounded-full shadow-md"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  <h3 className="font-serif text-xl text-[#422F2E] font-normal tracking-wide mb-6 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#E08B81]" /> Drop Us A Note
                  </h3>

                  {/* Grid row 1: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                        Your Name <span className="text-[#F1A499]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Fatima Ali"
                        className="w-full px-5 py-3.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                        Your Email <span className="text-[#F1A499]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. fatima@gmail.com"
                        className="w-full px-5 py-3.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Row 2: Instagram and Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                        WhatsApp Number
                      </label>
                      <input
                        type="text"
                        name="instagram"
                        value={formData.instagram}
                        onChange={handleInputChange}
                        placeholder="e.g. 03486516904"
                        className="w-full px-5 py-3.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
                      />
                    </div>

                    {/* Inquiry type Subject */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                        Topic of Inquiry
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-5 py-3.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full appearance-none cursor-pointer"
                      >
                        <option value="general">General Question</option>
                        <option value="stitching">Custom Hand Embroidery / Sizing</option>
                        <option value="gifting">Bespoke Gifting Kept-Chests</option>
                        <option value="collab">Collaborations / Wholesale</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Message */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                      Your Message <span className="text-[#F1A499]">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about the dream heirloom piece you wish to weave..."
                      className="w-full px-5 py-4 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 resize-none rounded-[20px]"
                    />
                  </div>

                  {/* Form CTA Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none hover-trigger rounded-full shadow-lg shadow-[#E08B81]/15"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Handcrafted Message</span>
                  </button>

                </form>
              )}
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
