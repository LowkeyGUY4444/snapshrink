import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const scrollToSection = (elementRef) => {
    window.scrollTo({
      top: elementRef.current.offsetTop - 80,
      behavior: 'smooth',
    });
  };
  return (
    <div className="selection:bg-blue-100">
      <Navbar
        onScrollToHero={() => scrollToSection(heroRef)}
        onScrollToFeatures={() => scrollToSection(featuresRef)}
      />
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