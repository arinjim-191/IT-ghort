
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProcessSteps from './components/ProcessSteps';
import Courses from './components/Courses';
import About from './components/About';
import FeaturesGrid from './components/FeaturesGrid';
import VideoGallery from './components/VideoGallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-['Hind_Siliguri',_sans-serif]">
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <ProcessSteps />
        <Courses />
        <About />
        <FeaturesGrid />
        <VideoGallery />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <AIChatBot />
    </div>
  );
};

export default App;
