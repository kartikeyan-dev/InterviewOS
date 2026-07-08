import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileUp, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

const ATSAnalyzer = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const handleUpload = () => {
    setAnalyzing(true);
    setAnalyzed(false);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass-panel rounded-2xl p-8 border border-white/10 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2 text-white">Resume ATS Analyzer</h3>
        <p className="text-gray-400 text-sm">Upload your resume to see how it performs against FAANG ATS algorithms.</p>
      </div>

      <AnimatePresence mode="wait">
        {!analyzing && !analyzed && (
          <motion.div 
            key="upload"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="border-2 border-dashed border-white/20 rounded-xl p-12 text-center hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group"
            onClick={handleUpload}
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <FileUp className="w-8 h-8 text-primary" />
            </div>
            <p className="text-white font-medium mb-1">Click to simulate resume upload</p>
            <p className="text-xs text-gray-500">PDF, DOCX (Max 5MB)</p>
          </motion.div>
        )}

        {analyzing && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="py-16 text-center flex flex-col items-center justify-center"
          >
            <RefreshCw className="w-12 h-12 text-primary animate-spin mb-6" />
            <p className="text-lg font-medium text-white mb-2">Analyzing Resume Structure...</p>
            <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden mt-4">
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-1/2 h-full bg-gradient-to-r from-transparent via-primary to-transparent"
              />
            </div>
          </motion.div>
        )}

        {analyzed && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-4 border-secondary flex items-center justify-center font-bold text-lg text-white">
                  72
                </div>
                <div>
                  <h4 className="font-semibold text-white">ATS Score</h4>
                  <p className="text-xs text-yellow-500">Needs Minor Improvements</p>
                </div>
              </div>
              <button 
                onClick={() => setAnalyzed(false)}
                className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Re-upload
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                <h5 className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Strengths
                </h5>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li>• Strong action verbs detected (85%)</li>
                  <li>• Quantified impact in 3/4 bullet points</li>
                  <li>• Standard clean formatting</li>
                </ul>
              </div>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <h5 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Missing Keywords
                </h5>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs rounded bg-red-500/20 text-red-300">Docker</span>
                  <span className="px-2 py-1 text-xs rounded bg-red-500/20 text-red-300">CI/CD</span>
                  <span className="px-2 py-1 text-xs rounded bg-red-500/20 text-red-300">AWS</span>
                </div>
              </div>
            </div>
            
            <button className="w-full py-3 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors">
              Generate AI Improved Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ATSAnalyzer;
