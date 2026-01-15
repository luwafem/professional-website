import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a subtle border/background shift on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Publications', href: '#books' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Typographic Wordmark Logo */}
          <Link to="/" className="group flex items-center space-x-4">
            <div className="flex flex-col">
              <span className="text-lg lg:text-xl font-light tracking-[0.2em] text-[#1a1a1a] group-hover:text-gold transition-colors uppercase">
                Bamidele <span className="font-serif italic lowercase tracking-normal">Adewale</span>
              </span>
            </div>
            <div className="hidden sm:block h-6 w-[1px] bg-gray-200 rotate-[25deg]"></div>
            <span className="hidden sm:block text-[9px] uppercase tracking-[0.3em] text-gray-400 font-medium leading-tight">
              Global <br /> Leadership
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[10px] uppercase tracking-[0.25em] text-gray-500 hover:text-gold transition-all duration-300 font-bold"
              >
                {item.name}
              </a>
            ))}
            
            <Link 
              to="/contact" 
              className="px-6 py-2 border border-[#1a1a1a] text-[#1a1a1a] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#1a1a1a] hover:text-white transition-all duration-300"
            >
              Consultation
            </Link>
          </div>

          {/* Mobile Toggle - Professional Black Bars */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative z-[110] flex flex-col items-end space-y-1.5 focus:outline-none p-2"
          >
            <span className={`h-[1.5px] bg-[#1a1a1a] transition-all duration-300 ${isOpen ? 'w-6 rotate-[45deg] translate-y-[7.5px]' : 'w-6'}`} />
            <span className={`h-[1.5px] bg-[#1a1a1a] transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4'}`} />
            <span className={`h-[1.5px] bg-[#1a1a1a] transition-all duration-300 ${isOpen ? 'w-6 -rotate-[45deg] -translate-y-[7.5px]' : 'w-5'}`} />
          </button>
        </div>

        {/* Mobile Overlay - Full Screen Gallery Style */}
        <div className={`fixed inset-0 bg-white z-[105] flex flex-col transition-all duration-500 ease-in-out ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}>
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl uppercase tracking-[0.3em] text-[#1a1a1a] font-light hover:text-gold transition-colors"
              >
                {item.name}
              </a>
            ))}
            <Link 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className="mt-6 px-10 py-4 bg-[#1a1a1a] text-white text-xs uppercase tracking-[0.2em] font-bold shadow-xl"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;