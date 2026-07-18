import React from 'react';
import { STORE_INFO } from '../data';
import { Heart, Sparkles, Feather } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function About() {
  const brandPillars = [
    {
      icon: <Feather className="w-5 h-5 text-[#E08B81] stroke-[1.25]" />,
      title: 'Luxury Ceremonial Fabrics',
      description: 'We select only the finest raw silk, velvet, cotton-silk, and airy organza. Every garment is lined with 100% breathable, hypoallergenic cotton to ensure itch-free comfort so children can celebrate all day long.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#E08B81] stroke-[1.25]" />,
      title: 'Artisan Handcrafts & Tilla',
      description: 'Our embellishments honor timeless Pakistani heritage. Skilled local artisans meticulously hand-embroider each piece with exquisite gold tilla thread, delicate gota patti work, and delicate motifs.',
    },
    {
      icon: <Feather className="w-5 h-5 text-[#E08B81] stroke-[1.25]" />,
      title: 'Festive Heirlooms',
      description: 'We design premium, slow-fashion celebratory apparel with durable, high-end stitching. Each ethnic suit and party gown is meant to be stored, cherished, and passed down as a treasured family keepsake.',
    },
  ];

  return (
    <section className="bg-[#FFF8F7] pt-32 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Layout Story Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Column 1: Story Images Grid with organic rounded borders */}
          <ScrollReveal direction="left" className="lg:col-span-5 grid grid-cols-12 gap-4">
            <div className="col-span-8 aspect-[4/5] bg-[#FFF0EE] overflow-hidden border border-[#F5E1DF]/60 shadow-md rounded-[32px] transform translate-z-0">
              <img
                src="https://images.unsplash.com/photo-1617331140180-e8262094733a?auto=format&fit=crop&w=800&q=80"
                alt="Soft organic fabrics of Little Birdss PK"
                className="w-full h-full object-cover filter brightness-[0.98] hover:scale-105 transition-transform duration-[1.5s]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-4 aspect-square bg-[#FFF0EE] overflow-hidden self-end border border-[#F5E1DF]/60 shadow-sm rounded-[24px] transform translate-z-0">
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
                alt="Whimsical children details"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-12 aspect-[16/9] bg-[#FFF0EE] overflow-hidden border border-[#F5E1DF]/60 shadow-md rounded-[32px] transform translate-z-0">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
                alt="Boutique closet layout"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </ScrollReveal>

          {/* Column 2: Heartfelt Brand Biography */}
          <ScrollReveal direction="right" className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-[#F1A499] font-semibold">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wide text-[#38201E] leading-tight">
                {STORE_INFO.storyTitle}
              </h2>
            </div>

            <div className="h-[1px] w-20 bg-[#E08B81]" />

            <div className="space-y-6 text-[#6B514F] font-sans text-sm sm:text-base leading-relaxed font-light">
              <p className="first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#F1A499] first-letter:mr-2 first-letter:float-left">
                {STORE_INFO.storyText1}
              </p>
              <p>
                {STORE_INFO.storyText2}
              </p>
            </div>

            {/* Quote decoration */}
            <div className="border-l-2 border-[#F1A499]/30 pl-4 py-1 italic font-serif text-base text-[#422F2E]/80">
              "We believe childhood is a brief, beautiful season, and the clothes they wear should reflect that magic."
            </div>
          </ScrollReveal>

        </div>

        {/* Brand Core Pillars */}
        <div className="mt-24 pt-20 border-t border-[#F5E1DF]/50">
          <ScrollReveal direction="up">
            <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
              <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-semibold">Our Values</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#38201E]">Designed with Intention</h3>
              <p className="text-xs text-[#8C716F] font-sans tracking-wide">Every single garment is a testament to pure ingredients and ethical hands.</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {brandPillars.map((pillar, index) => (
              <ScrollReveal key={index} delay={index * 150} direction="up" className="h-full">
                <div
                  className="bg-white/60 border border-[#F5E1DF] p-8 space-y-5 flex flex-col justify-between hover:border-[#E08B81]/50 transition-all duration-300 rounded-[32px] overflow-hidden shadow-sm h-full"
                >
                  <div className="p-3 bg-[#FFF8F7] border border-[#F5E1DF] rounded-full w-fit">
                    {pillar.icon}
                  </div>
                  <div className="space-y-2.5">
                    <h4 className="font-serif text-lg font-medium text-[#422F2E]">{pillar.title}</h4>
                    <p className="text-xs text-[#6B514F] font-sans leading-relaxed font-light">{pillar.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
