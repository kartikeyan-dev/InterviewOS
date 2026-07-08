import React from 'react';
import { motion } from 'framer-motion';
import { 
  Map, FileCheck, Mic2, LineChart, 
  Lightbulb, ShieldAlert, Code2, GraduationCap 
} from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: <Map className="w-6 h-6 text-primary" />,
      title: "AI Career Roadmap Engine",
      desc: "Generates semester-wise placement plans tailored to your exact target companies."
    },
    {
      icon: <FileCheck className="w-6 h-6 text-secondary" />,
      title: "Resume Intelligence",
      desc: "Analyzes resumes and provides recruiter-level feedback to beat any ATS."
    },
    {
      icon: <Mic2 className="w-6 h-6 text-accent" />,
      title: "AI Mock Interview System",
      desc: "Simulates technical and behavioral interviews with real-time feedback."
    },
    {
      icon: <LineChart className="w-6 h-6 text-green-500" />,
      title: "Probability Predictor",
      desc: "Predicts chances of getting shortlisted based on real historical data."
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-yellow-500" />,
      title: "Project Recommender",
      desc: "Suggests unique, high-impact projects based on your career goals."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-red-500" />,
      title: "Skill Gap Detector",
      desc: "Identifies missing skills and generates customized learning paths."
    },
    {
      icon: <Code2 className="w-6 h-6 text-purple-500" />,
      title: "Coding Analytics",
      desc: "Tracks LeetCode and competitive programming performance in real-time."
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-blue-400" />,
      title: "University Dashboard",
      desc: "Advanced analytics for colleges and placement officers to track student progress."
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Platform Capabilities</h2>
          <h3 className="text-4xl font-bold mb-6">Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">land the offer</span>.</h3>
          <p className="text-gray-400 text-lg">
            A complete operating system for your college-to-career journey, powered by advanced artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1 group bg-white/5"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
