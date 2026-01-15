import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PublicationsSection from './components/PublicationsSection';
import ContactSection from './components/ContactSection';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <AboutSection />
              <ServicesSection />
              <PublicationsSection />
              <ContactSection />
              <Footer />
            </>
          } />
          <Route path="/contact" element={
            <>
              <Navigation />
              <ContactSection />
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;