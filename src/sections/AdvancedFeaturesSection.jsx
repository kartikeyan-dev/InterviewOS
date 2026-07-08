import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ATSAnalyzer from '../components/ui/ATSAnalyzer';
import InterviewSimulator from '../components/ui/InterviewSimulator';
import ReadinessCalculator from '../components/ui/ReadinessCalculator';

const AdvancedFeaturesSection = () => {
  const [activeTab, setActiveTab] = useState('ats');

  const tabs = [
    { id: 'ats', label: 'ATS Simulator', subtitle: 'Resume Intelligence' },
    { id: 'interview', label: 'AI Mock Interviews', subtitle: 'Real-time Feedback' },
    { id: 'readiness', label: 'Readiness Engine', subtitle: 'Predictive Analytics' }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Core Infrastructure</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Engineered for your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Dream Job</span>.</h3>
          <p className="text-gray-400 text-lg">
            Experience the power of enterprise-grade AI tools designed specifically for engineering placements.
          </p>
        </div>

        {/* Custom Tabs */}
        <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
          <div className="w-full md:w-1/3 space-y-4">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${
                  activeTab === tab.id 
                    ? 'bg-white/10 border-primary/50 shadow-[0_0_20px_rgba(37,99,235,0.15)]' 
                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                }`}
              >
                <div className="text-sm text-gray-400 mb-1">{tab.subtitle}</div>
                <div className={`text-xl font-bold ${activeTab === tab.id ? 'text-white' : 'text-gray-300'}`}>
                  {tab.label}
                </div>
              </button>
            ))}
          </div>
          
          <div className="w-full md:w-2/3 flex items-center justify-center min-h-[600px] relative">
             <AnimatePresence mode="wait">
               {activeTab === 'ats' && (
                 <motion.div 
                   key="ats"
                   initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                   className="w-full"
                 >
                   <ATSAnalyzer />
                 </motion.div>
               )}
               {activeTab === 'interview' && (
                 <motion.div 
                   key="interview"
                   initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                   className="w-full"
                 >
                   <InterviewSimulator />
                 </motion.div>
               )}
               {activeTab === 'readiness' && (
                 <motion.div 
                   key="readiness"
                   initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                   className="w-full"
                 >
                   <ReadinessCalculator />
                 </motion.div>
               )}
             </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvancedFeaturesSection;
