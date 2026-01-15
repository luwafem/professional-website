import React from 'react';
import { bamideleProfile } from '../data/bamideleData';

const PublicationsSection = () => {
  return (
    <section id="books" className="py-24 bg-white text-[#1a1a1a]">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Header - Minimalist */}
        <div className="relative mb-24 text-center lg:text-left">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Thought Leadership</p>
          <h2 className="text-4xl lg:text-6xl font-light tracking-tight leading-none mb-8">
            Literary <span className="font-serif italic text-gold">Contributions</span>
          </h2>
          <div className="h-[1px] w-24 bg-gray-200 mx-auto lg:mx-0" />
        </div>

        {/* Books List - High-End Editorial Layout */}
        <div className="space-y-32">
          {bamideleProfile.publications.map((book, index) => (
            <div key={index} className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
              {/* Year/Publisher Meta */}
              <div className="w-full lg:w-1/4 pt-2">
                <div className="flex lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-4">
                  <span className="text-4xl font-serif italic text-gray-100 leading-none">0{index + 1}</span>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">{book.publisher}</p>
                    <p className="text-xs text-gray-400 font-light">{book.year}</p>
                  </div>
                </div>
              </div>

              {/* Book Content */}
              <div className="w-full lg:w-2/4 space-y-6">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-2 uppercase">{book.title}</h3>
                  <p className="text-gold font-serif italic text-lg">{book.subtitle}</p>
                </div>
                <p className="text-gray-500 font-light leading-relaxed">
                  {book.description}
                </p>
                <div className="pt-4">
                  <a href="#" className="group inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] font-bold">
                    Acquire Publication
                    <span className="w-8 h-[1px] bg-gold group-hover:w-12 transition-all duration-300" />
                  </a>
                </div>
              </div>

              {/* Technical Detail */}
              <div className="w-full lg:w-1/4 lg:text-right pt-2 border-t lg:border-t-0 lg:border-l border-gray-100 lg:pl-12">
                <p className="text-[10px] uppercase tracking-widest text-gray-300 mb-2">Registration</p>
                <p className="text-xs font-mono text-gray-400">ISBN {book.isbn}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials - Clean Press-Style */}
        <div className="mt-40 pt-24 border-t border-gray-100">
          <h3 className="text-[11px] uppercase tracking-[0.4em] font-bold text-gray-300 text-center mb-20">Global Recognition</h3>
          <div className="grid md:grid-cols-3 gap-16 lg:gap-24">
            {bamideleProfile.testimonials.map((testimonial, index) => (
              <div key={index} className="space-y-8 text-center md:text-left">
                <p className="text-lg font-serif italic text-gray-600 leading-relaxed relative">
                   <span className="absolute -top-6 -left-4 text-4xl text-gold/10 font-serif">"</span>
                   {testimonial.quote}
                </p>
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#1a1a1a]">{testimonial.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-gold mt-1">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PublicationsSection;