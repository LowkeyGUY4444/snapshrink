import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  // Create references for each section
  const heroRef = useRef(null);
  const featuresRef = useRef(null);

  // Smooth scroll function
  const scrollToSection = (elementRef) => {
    window.scrollTo({
      top: elementRef.current.offsetTop - 80, // -80 to account for the sticky navbar height
      behavior: 'smooth',
    });
  };

  return (
    <div className="selection:bg-blue-100">
      <Navbar
        onScrollToHero={() => scrollToSection(heroRef)}
        onScrollToFeatures={() => scrollToSection(featuresRef)}
      />

      {/* Attach the refs to the components */}
      <div ref={heroRef}>
        <Hero />
      </div>

      <div ref={featuresRef} id="how-it-works">
        <Features />
      </div>

      <Footer />
    </div>
  );
}

export default App;