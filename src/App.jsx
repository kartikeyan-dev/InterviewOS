import React from 'react';
import Navbar from './components/layout/Navbar';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import AdvancedFeaturesSection from './sections/AdvancedFeaturesSection';
import MetricsSection from './sections/MetricsSection';
import PricingSection from './sections/PricingSection';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-white font-sans selection:bg-primary/30 selection:text-white">
      {/* Aurora Background Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-aurora opacity-60 mix-blend-screen"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <HeroSection />
          <FeaturesSection />
          <AdvancedFeaturesSection />
          <MetricsSection />
          <PricingSection />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;
