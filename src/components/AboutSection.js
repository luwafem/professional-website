import React from 'react';
import { bamideleProfile } from '../data/bamideleData';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="relative mb-20 lg:mb-32">
          <span className="absolute -top-10 left-0 text-[12vw] font-bold text-gray-50 opacity-[0.03] select-none uppercase tracking-tighter">
            Philosophy
          </span>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4">About the Visionary</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-[#1a1a1a]">
                A Legacy of <br />
                <span className="font-serif italic text-gold">Purposeful Leadership</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm uppercase tracking-widest max-w-xs leading-loose">
              Blending visionary leadership with practical expertise across global markets.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Bio Column */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-gray-300">Professional Journey</h3>
              <p className="text-xl text-[#1a1a1a] font-light leading-relaxed">
                {bamideleProfile.bio}
              </p>
              <p className="text-gray-500 leading-relaxed font-light">
                {bamideleProfile.detailedBio}
              </p>
            </div>

            {/* Credentials - Minimalist Grid */}
            <div className="pt-12 border-t border-gray-100">
              <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-gray-300 mb-8">Academic Foundation</h4>
              <div className="grid sm:grid-cols-2 gap-8">
                {bamideleProfile.education.map((edu, index) => (
                  <div key={index} className="flex gap-4">
                    <span className="text-gold text-xs font-serif italic mt-1">0{index + 1}</span>
                    <p className="text-sm text-gray-600 leading-relaxed uppercase tracking-wider">{edu}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievements Column */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32 space-y-12">
              <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-gray-300">Milestones</h3>
              
              <div className="space-y-10">
                {bamideleProfile.achievements.map((achievement, index) => (
                  <div key={index} className="group relative">
                    <div className="flex items-baseline gap-6">
                      <span className="text-xs font-bold text-gold/40 group-hover:text-gold transition-colors duration-300">
                        {achievement.year}
                      </span>
                      <div className="space-y-2">
                        <h4 className="text-lg font-medium text-[#1a1a1a]">{achievement.title}</h4>
                        <p className="text-sm text-gray-400 font-light leading-relaxed">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Minimalist Signature Quote */}
              <div className="mt-16 pt-12 border-t border-gray-100">
                <div className="space-y-6">
                   <p className="text-lg font-serif italic text-gray-500 leading-relaxed">
                    "Excellence is not a destination, but a continuous journey of growth and impact."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-[1px] w-8 bg-gold"></div>
                    <span className="text-sm uppercase tracking-[0.3em] font-bold">
                      {bamideleProfile.signature || "Bamidele Adewale"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;