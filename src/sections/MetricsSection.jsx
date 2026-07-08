import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Code2 } from 'lucide-react';

const MetricsSection = () => {
  return (
    <section id="product" className="py-24 relative overflow-hidden bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">AI Roadmap Generator</h2>
          <h3 className="text-4xl font-bold mb-6">Personalized Paths to <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Top Companies</span>.</h3>
          <p className="text-gray-400 text-lg">
            Track your dream companies and follow AI-generated timelines tailored to your exact career goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Dream Company Tracker */}
          <div className="glass-panel rounded-2xl p-8 border border-white/10 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <h4 className="text-xl font-bold mb-8 flex items-center gap-3"><Target className="w-6 h-6 text-primary"/> Dream Company Tracker</h4>
            
            <div className="space-y-6">
              {[
                { name: 'Google', readiness: 85, color: 'bg-green-500' },
                { name: 'Microsoft', readiness: 92, color: 'bg-green-500' },
                { name: 'Amazon', readiness: 78, color: 'bg-yellow-500' },
                { name: 'Meta', readiness: 65, color: 'bg-orange-500' },
                { name: 'Atlassian', readiness: 40, color: 'bg-red-500' },
              ].map((company, idx) => (
                <div key={idx} className="group/item">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-gray-300 group-hover/item:text-white transition-colors">{company.name}</span>
                    <span className="text-gray-400 font-mono">{company.readiness}% Readiness</span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${company.readiness}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: idx * 0.15, ease: "easeOut" }}
                      className={`h-full ${company.color} shadow-[0_0_10px_currentColor]`}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Timeline */}
          <div className="glass-panel rounded-2xl p-8 border border-white/10 relative group">
             <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
             <h4 className="text-xl font-bold mb-8 flex items-center gap-3"><TrendingUp className="w-6 h-6 text-secondary"/> 4-Year Career Timeline</h4>
             
             <div className="relative border-l-2 border-white/10 ml-4 space-y-8">
               {[
                 { year: 'Year 1', title: 'Foundations & Core CS', desc: 'Mastering C++, basic data structures, and computer organization.' },
                 { year: 'Year 2', title: 'Advanced DSA & Development', desc: 'LeetCode mediums, React/Node.js, and open source contributions.' },
                 { year: 'Year 3', title: 'Projects & Internships', desc: 'Building SaaS applications, System Design, and Summer Analyst roles.' },
                 { year: 'Year 4', title: 'Placements & Offers', desc: 'Mock interviews, behavioral prep, and securing FAANG offers.' },
               ].map((step, idx) => (
                 <motion.div 
                   key={idx} 
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: idx * 0.2 }}
                   className="relative pl-8"
                 >
                   <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-secondary flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                   </div>
                   <div className="text-xs font-bold text-secondary tracking-wider uppercase mb-1">{step.year}</div>
                   <h5 className="text-lg font-bold text-white mb-2">{step.title}</h5>
                   <p className="text-sm text-gray-400">{step.desc}</p>
                 </motion.div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
