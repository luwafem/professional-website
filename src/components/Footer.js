import React from 'react';
import { bamideleProfile } from '../data/bamideleData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-[#1a1a1a] pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Top Section: Brand & Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Column 1: Brand Wordmark */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col">
              <span className="text-xl font-light tracking-[0.2em] text-[#1a1a1a] uppercase">
                Bamidele <span className="font-serif italic lowercase tracking-normal">Adewale</span>
              </span>
              <p className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mt-2">
                Global Leadership
              </p>
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xs">
              Engineering institutional growth and visionary leadership across three continents.
            </p>
          </div>

          {/* Column 2: Navigation Map */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-300">Portfolio</h4>
            <ul className="space-y-3">
              {['About', 'Services', 'Books', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-xs text-gray-500 hover:text-gold transition-colors duration-300">
                    {link === 'Books' ? 'Publications' : link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Expertise */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-300">Expertise</h4>
            <ul className="space-y-3 text-xs text-gray-500 font-light">
              <li>Strategic Consulting</li>
              <li>Real Estate Development</li>
              <li>Investment Advisory</li>
              <li>Thought Leadership</li>
            </ul>
          </div>

          {/* Column 4: Global HQ */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-300">Global Offices</h4>
            <div className="space-y-3">
              <p className="text-xs text-gray-500">Lagos • London • Dubai</p>
              <p className="text-xs font-medium">{bamideleProfile.contact.email}</p>
            </div>
          </div>
        </div>

        {/* Bottom Section: Legal & Back to Top */}
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Copyright Info */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-[10px] uppercase tracking-widest text-gray-400">
              © {new Date().getFullYear()} Bamidele Adewale
            </p>
            <span className="hidden md:block h-3 w-[1px] bg-gray-200"></span>
            <p className="text-[10px] uppercase tracking-widest text-gray-300">
              Confidentiality Guaranteed
            </p>
          </div>

          {/* Minimalist Back to Top */}
          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-3 transition-transform hover:-translate-y-1"
          >
            <span className="h-10 w-[1px] bg-gray-200 group-hover:bg-gold transition-colors"></span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400 group-hover:text-gold transition-colors font-bold">Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;