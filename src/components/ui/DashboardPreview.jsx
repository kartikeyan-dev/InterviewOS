import React from 'react';
import { motion } from 'framer-motion';
import { Code, FileText, Target, BrainCircuit, Activity } from 'lucide-react';

const DashboardPreview = () => {
  return (
    <div className="w-full rounded-xl border border-white/10 bg-surface shadow-2xl overflow-hidden glass-panel relative">
      {/* Top Bar */}
      <div className="flex items-center px-4 py-3 border-b border-white/10 bg-black/40">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="mx-auto text-xs text-gray-500 font-mono">dashboard.interviewos.ai</div>
      </div>

      {/* Dashboard Content */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          <div className="glass-panel p-5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors cursor-default">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/20 rounded-lg text-primary">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-medium text-sm">Placement Readiness</h3>
            </div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-4xl font-bold">84</span>
              <span className="text-gray-400 mb-1">/ 100</span>
            </div>
            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '84%' }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-primary to-secondary"
              ></motion.div>
            </div>
            <p className="text-xs text-green-400 mt-3">+12 pts since last week</p>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors cursor-default">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-medium text-sm">Resume ATS Score</h3>
            </div>
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center my-2">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-800" />
                <motion.circle 
                  cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" 
                  strokeDasharray="351.8" strokeDashoffset="351.8"
                  animate={{ strokeDashoffset: 351.8 - (351.8 * 0.92) }}
                  transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  className="text-secondary drop-shadow-[0_0_8px_rgba(147,51,234,0.5)]"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold">92%</span>
              </div>
            </div>
            <p className="text-xs text-center text-gray-400 mt-2">Passed Google ATS format</p>
          </div>
        </div>

        {/* Middle Column (Main Activity) */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="glass-panel p-5 rounded-xl border border-white/5 bg-white/5 flex-grow">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/20 rounded-lg text-accent">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="font-medium text-sm">Skill Gap Analysis</h3>
              </div>
              <button className="text-xs text-primary hover:text-white transition-colors">View full roadmap →</button>
            </div>
            
            <div className="space-y-4">
              {[
                { skill: 'Data Structures', level: 90, color: 'bg-primary', shadow: 'shadow-[0_0_10px_rgba(37,99,235,0.5)]' },
                { skill: 'System Design', level: 45, color: 'bg-yellow-500', shadow: 'shadow-[0_0_10px_rgba(234,179,8,0.5)]' },
                { skill: 'React & Frontend', level: 85, color: 'bg-accent', shadow: 'shadow-[0_0_10px_rgba(6,182,212,0.5)]' },
                { skill: 'Behavioral', level: 60, color: 'bg-secondary', shadow: 'shadow-[0_0_10px_rgba(147,51,234,0.5)]' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-300">{item.skill}</span>
                    <span className="text-gray-400 font-mono text-xs">{item.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.level}%` }}
                      transition={{ duration: 1, delay: 1 + (idx * 0.2), ease: "easeOut" }}
                      className={`h-full ${item.color} ${item.shadow}`}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg flex items-start gap-3">
              <BrainCircuit className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-white mb-1">AI Recommendation</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Your System Design score is holding back your Google readiness. Focus on distributed caching and load balancers this week.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass-panel p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs uppercase tracking-wider font-semibold">
                <Code className="w-3.5 h-3.5" /> LeetCode Progress
              </div>
              <div className="text-3xl font-bold mb-2">342<span className="text-xs font-normal text-gray-500 ml-1">solved</span></div>
              <div className="flex gap-1 h-1.5">
                <motion.div initial={{flex:0}} animate={{flex: 150}} transition={{duration:1, delay:0.5}} className="bg-green-500 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.5)]"></motion.div>
                <motion.div initial={{flex:0}} animate={{flex: 130}} transition={{duration:1, delay:0.5}} className="bg-yellow-500 rounded-full shadow-[0_0_5px_rgba(234,179,8,0.5)]"></motion.div>
                <motion.div initial={{flex:0}} animate={{flex: 62}} transition={{duration:1, delay:0.5}} className="bg-red-500 rounded-full shadow-[0_0_5px_rgba(239,68,68,0.5)]"></motion.div>
              </div>
            </div>
            
            <div className="glass-panel p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs uppercase tracking-wider font-semibold">
                <Target className="w-3.5 h-3.5" /> Next Milestone
              </div>
              <div className="text-sm font-medium mb-1 truncate text-white">Mock Interview: Google</div>
              <div className="text-xs text-primary bg-primary/10 inline-block px-2 py-1 rounded-md mt-1">Tomorrow, 10 AM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;
