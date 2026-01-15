import React from 'react';
import { bamideleProfile } from '../data/bamideleData';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-white text-[#1a1a1a] overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 hidden lg:block">
        <span className="text-[25vw] font-bold text-gray-50 leading-none select-none">
          BA
        </span>
      </div>

      <div className="container mx-auto px-6 lg:px-12 min-h-screen flex flex-col justify-center">
        <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Area */}
          <div className="lg:col-span-7 pt-20 lg:pt-0 order-2 lg:order-1">
            <div className="space-y-10">
              <div className="space-y-4">
                <p className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold inline-block border-b border-gold/30 pb-2">
                  The Vanguard of Global Strategy
                </p>
                <h1 className="text-6xl md:text-8xl lg:text-[110px] font-light tracking-tighter leading-[0.9] text-slate-900">
                  Bamidele <br />
                  <span className="font-serif italic text-gold">Adewale</span>
                </h1>
              </div>

              <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed max-w-lg border-l-2 border-gray-100 pl-6">
                {bamideleProfile.tagline}
              </p>

              {/* Stats - Horizontal Minimalist */}
              <div className="flex flex-wrap gap-12 pt-4">
                {[
                  { label: 'Managed Assets', val: '$2B+' },
                  { label: 'Global Experience', val: '25Yrs' },
                  { label: 'Strategic Reach', val: '50+ Nations' }
                ].map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{stat.label}</p>
                    <p className="text-2xl font-light text-slate-800 tracking-tight">{stat.val}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-10 pt-6">
                <a 
                  href="#contact" 
                  className="w-full sm:w-auto px-14 py-5 bg-[#1a1a1a] text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all duration-500"
                >
                  Consultation
                </a>
                <a 
                  href="#services" 
                  className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-gold transition-colors"
                >
                  View Ecosystem
                  <span className="w-12 h-[1px] bg-gray-200 group-hover:w-16 group-hover:bg-gold transition-all duration-500"></span>
                </a>
              </div>
            </div>
          </div>

          {/* Image Area - The "Gallery Frame" */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative aspect-[4/5] lg:aspect-[3/4] group">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-gray-100 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-700"></div>
              
              <div className="w-full h-full overflow-hidden bg-gray-100 grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out shadow-2xl">
                <img 
                  src={bamideleProfile.image} 
                  alt="Bamidele Adewale"
                  className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[2s]"
                />
              </div>
              
              {/* Image Caption */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 hidden lg:block border border-gray-50">
                 <p className="text-[9px] uppercase tracking-[0.4em] text-gray-400 leading-none">Perspective No.</p>
                 <p className="text-lg font-serif italic text-gold">001</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Global Locations */}
      <div className="absolute right-10 bottom-10 hidden xl:block">
        <div className="flex gap-8 text-[9px] uppercase tracking-[0.3em] font-bold text-gray-300">
          <span>Lagos</span>
          <span className="text-gold">•</span>
          <span>London</span>
          <span className="text-gold">•</span>
          <span>Dubai</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;