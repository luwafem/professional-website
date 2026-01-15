import React from 'react';
import { bamideleProfile } from '../data/bamideleData';

const ServicesSection = () => {
  const serviceCategories = [
    { title: 'CEO & Strategic Consulting', services: bamideleProfile.services.consulting },
    { title: 'Real Estate Executive Services', services: bamideleProfile.services.realEstate },
    { title: 'Investment Advisory', services: bamideleProfile.services.investment },
    { title: 'Speaking & Thought Leadership', services: bamideleProfile.services.speaking }
  ];

  return (
    <section id="services" className="py-24 bg-white text-[#1a1a1a]">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Header - Editorial Style */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-xl">
            <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Core Competencies</p>
            <h2 className="text-4xl lg:text-6xl font-light tracking-tight leading-none">
              Strategic <span className="font-serif italic text-gold">Offerings</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-xs font-light leading-relaxed">
            Cross-disciplinary solutions engineered for institutional growth and global impact.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 border border-gray-100 shadow-2xl">
          {serviceCategories.map((category, index) => (
            <div key={index} className="bg-white p-10 hover:bg-[#fbfbfb] transition-colors duration-500 group">
              <span className="text-[10px] font-bold text-gray-300 group-hover:text-gold transition-colors tracking-[0.2em]">
                0{index + 1}
              </span>
              <h3 className="text-lg font-bold mt-6 mb-8 h-12 flex items-center">
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.services.map((service, sIndex) => (
                  <li key={sIndex} className="text-[13px] text-gray-500 font-light flex gap-3 leading-snug">
                    <span className="w-1.5 h-1.5 bg-gold/30 rounded-full mt-1.5 flex-shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Initiatives - High Contrast Layout */}
        <div className="mt-32">
          <div className="flex items-center gap-6 mb-16">
            <h3 className="text-2xl font-light tracking-tight">Active <span className="font-serif italic text-gold">Initiatives</span></h3>
            <div className="h-[1px] flex-grow bg-gray-100" />
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {bamideleProfile.currentProjects.map((project, index) => (
              <div key={index} className="relative group">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-gold border-b border-gold/30 pb-1">
                    {project.status}
                  </span>
                  <span className="text-xl font-light text-gray-900">{project.value}</span>
                </div>
                <h4 className="text-lg font-bold mb-3 group-hover:text-gold transition-colors">
                  {project.name}
                </h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  {project.description}
                </p>
                {/* Decorative hover line */}
                <div className="absolute -bottom-4 left-0 w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;