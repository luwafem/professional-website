import React, { useState } from 'react';
import { bamideleProfile } from '../data/bamideleData';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Inquiry Received:', formData);
    alert('Thank you. A representative from Bamidele Adewale\'s office will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
  };

  const offices = [
    { city: 'Lagos', country: 'Nigeria', address: bamideleProfile.contact.office.lagos, phone: bamideleProfile.contact.phone.nigeria },
    { city: 'London', country: 'United Kingdom', address: bamideleProfile.contact.office.london, phone: bamideleProfile.contact.phone.uk },
    { city: 'Dubai', country: 'UAE', address: bamideleProfile.contact.office.dubai, phone: bamideleProfile.contact.phone.uae }
  ];

  return (
    <section id="contact" className="py-24 bg-white text-[#1a1a1a]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-32">
          
          {/* Left Column: Information */}
          <div className="lg:w-1/3 space-y-16">
            <header className="space-y-4">
              <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Inquiries</p>
              <h2 className="text-5xl font-light tracking-tight leading-none">
                Establish <br />
                <span className="font-serif italic text-gold">Contact</span>
              </h2>
              <p className="text-gray-400 font-light text-sm leading-relaxed max-w-xs">
                For global consulting, board appointments, or speaking engagements.
              </p>
            </header>

            <div className="space-y-12">
              {offices.map((office, idx) => (
                <div key={idx} className="group">
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-gray-300 mb-3 flex items-center gap-3">
                    <span className="w-6 h-[1px] bg-gray-200 group-hover:w-10 group-hover:bg-gold transition-all duration-300"></span>
                    {office.city}
                  </h4>
                  <p className="text-sm font-light leading-relaxed text-gray-500">{office.address}</p>
                  <p className="text-sm font-medium mt-1">{office.phone}</p>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-100 flex gap-6">
               <a href="#" className="text-xs uppercase tracking-widest font-bold hover:text-gold transition-colors">LinkedIn</a>
               <a href="#" className="text-xs uppercase tracking-widest font-bold hover:text-gold transition-colors">Twitter</a>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:w-2/3 bg-[#fbfbfb] p-8 md:p-12 lg:p-16">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid md:grid-cols-2 gap-10">
                <div className="relative">
                  <input
                    type="text" name="name" value={formData.name} onChange={handleChange} required
                    className="w-full bg-transparent border-b border-gray-200 py-3 text-sm focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
                    placeholder="Name"
                  />
                  <label className="absolute left-0 -top-3.5 text-gray-400 text-[10px] uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-gold">Full Name *</label>
                </div>
                <div className="relative">
                  <input
                    type="email" name="email" value={formData.email} onChange={handleChange} required
                    className="w-full bg-transparent border-b border-gray-200 py-3 text-sm focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
                    placeholder="Email"
                  />
                  <label className="absolute left-0 -top-3.5 text-gray-400 text-[10px] uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-gold">Professional Email *</label>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="relative">
                  <select
                    name="service" value={formData.service} onChange={handleChange} required
                    className="w-full bg-transparent border-b border-gray-200 py-3 text-sm focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option value="">Select Service</option>
                    <option value="Consulting">Strategic Consulting</option>
                    <option value="Advisory">Investment Advisory</option>
                    <option value="Speaking">Speaking Engagements</option>
                  </select>
                  <label className="absolute left-0 -top-3.5 text-gray-400 text-[10px] uppercase tracking-widest">Inquiry Type</label>
                </div>
                <div className="relative">
                  <input
                    type="text" name="company" value={formData.company} onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-200 py-3 text-sm focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
                    placeholder="Organization"
                  />
                  <label className="absolute left-0 -top-3.5 text-gray-400 text-[10px] uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-gold">Organization</label>
                </div>
              </div>

              <div className="relative">
                <textarea
                  name="message" value={formData.message} onChange={handleChange} required rows="4"
                  className="w-full bg-transparent border-b border-gray-200 py-3 text-sm focus:outline-none focus:border-gold transition-colors peer placeholder-transparent resize-none"
                  placeholder="Message"
                ></textarea>
                <label className="absolute left-0 -top-3.5 text-gray-400 text-[10px] uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-gold">Message / Scope of Interest *</label>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">* Required Fields</p>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-16 py-5 bg-[#1a1a1a] text-white text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-gold transition-all duration-300"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;