import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator } from 'lucide-react';

const ReadinessCalculator = () => {
  const [dsa, setDsa] = useState(150);
  const [cgpa, setCgpa] = useState(8.5);
  const [projects, setProjects] = useState(3);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Basic calculation logic for demonstration
    const dsaScore = Math.min((dsa / 500) * 40, 40);
    const cgpaScore = ((cgpa - 5) / 5) * 30; // 5 to 10 scale maps to 0 to 30
    const projScore = Math.min(projects * 10, 30);
    const total = Math.max(0, Math.min(Math.round(dsaScore + cgpaScore + projScore), 100));
    setScore(total);
  }, [dsa, cgpa, projects]);

  return (
    <div className="glass-panel rounded-2xl p-8 max-w-xl w-full border border-white/10 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-white/5 rounded-xl border border-white/10">
          <Calculator className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Placement Readiness Engine</h3>
          <p className="text-sm text-gray-400">Tweak the metrics to see your chances</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-300">DSA Problems Solved</label>
            <span className="text-primary font-mono">{dsa}</span>
          </div>
          <input 
            type="range" 
            min="0" max="1000" 
            value={dsa} 
            onChange={(e) => setDsa(Number(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-300">CGPA</label>
            <span className="text-accent font-mono">{cgpa.toFixed(1)}</span>
          </div>
          <input 
            type="range" 
            min="5" max="10" step="0.1"
            value={cgpa} 
            onChange={(e) => setCgpa(Number(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-300">Projects Completed</label>
            <span className="text-secondary font-mono">{projects}</span>
          </div>
          <input 
            type="range" 
            min="0" max="10" 
            value={projects} 
            onChange={(e) => setProjects(Number(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-secondary"
          />
        </div>
      </div>

      <div className="mt-10 p-6 rounded-xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-between">
        <div>
          <h4 className="text-sm text-gray-400 uppercase tracking-widest font-semibold mb-1">Global Readiness Score</h4>
          <p className="text-xs text-gray-500">Top {Math.max(1, 100 - score)}% of candidates</p>
        </div>
        <div className="relative">
           <motion.div 
             key={score}
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-[0_0_15px_rgba(37,99,235,0.4)]"
           >
             {score}
           </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ReadinessCalculator;
