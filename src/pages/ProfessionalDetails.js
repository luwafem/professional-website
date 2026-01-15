import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { professionals } from '../data/professionals';

const ProfessionalDetails = () => {
  const { id } = useParams();
  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundProfessional = professionals.find(p => p.id === parseInt(id));
    setProfessional(foundProfessional);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (!professional) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Professional not found</h2>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const typeColors = {
    'CEO': 'bg-blue-100 text-blue-800',
    'Real Estate Executive': 'bg-purple-100 text-purple-800',
    'Investment Adviser': 'bg-emerald-100 text-emerald-800',
    'Author': 'bg-amber-100 text-amber-800'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 py-8">
          <Link to="/" className="inline-flex items-center text-gray-300 hover:text-white mb-8 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Professionals
          </Link>
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
            <div className="lg:w-1/3">
              <img 
                src={professional.image} 
                alt={professional.name}
                className="w-full max-w-md rounded-2xl shadow-2xl"
              />
            </div>
            
            <div className="lg:w-2/3">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold inline-block mb-4 ${typeColors[professional.type]}`}>
                {professional.type}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">{professional.name}</h1>
              <p className="text-2xl text-gray-300 mb-6">{professional.title} • {professional.company}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-sm text-gray-300">Location</div>
                  <div className="text-lg font-semibold">{professional.location}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-sm text-gray-300">Experience</div>
                  <div className="text-lg font-semibold">{professional.experience}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-sm text-gray-300">Education</div>
                  <div className="text-lg font-semibold">{professional.education}</div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href={`mailto:${professional.contact.email}`}
                  className="btn-primary bg-gold border-gold hover:bg-yellow-600"
                >
                  Contact {professional.name.split(' ')[0]}
                </a>
                <a 
                  href={`https://${professional.contact.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary"
                >
                  View LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Bio */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl font-bold font-display text-gray-900 mb-6">Professional Biography</h2>
              <p className="text-gray-700 leading-relaxed text-lg">{professional.bio}</p>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl font-bold font-display text-gray-900 mb-6">Notable Achievements</h2>
              <div className="space-y-4">
                {professional.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center mr-4">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-700">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold font-display text-gray-900 mb-6">Services Offered</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {professional.services.map((service, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                        <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="font-semibold text-gray-900">{service}</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Expert consultation and strategic guidance tailored to your specific needs.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Specializations */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl font-bold font-display text-gray-900 mb-6">Areas of Expertise</h2>
              <div className="space-y-3">
                {professional.specializations.map((spec, index) => (
                  <div key={index} className="flex items-center">
                    <svg className="w-5 h-5 text-accent mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-br from-accent to-blue-600 rounded-2xl shadow-xl p-8 text-white">
              <h2 className="text-2xl font-bold font-display mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-blue-100">Email</div>
                    <a href={`mailto:${professional.contact.email}`} className="hover:underline">
                      {professional.contact.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-blue-100">Phone</div>
                    <a href={`tel:${professional.contact.phone}`} className="hover:underline">
                      {professional.contact.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-blue-100">LinkedIn</div>
                    <a 
                      href={`https://${professional.contact.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      View Profile
                    </a>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-8 py-3 bg-white text-accent font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalDetails;