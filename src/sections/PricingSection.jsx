import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const PricingSection = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      desc: "For early students exploring paths.",
      features: ["Basic Resume Analysis", "Limited Mock Interviews", "Public Community Access", "Standard Roadmap"],
      cta: "Get Started",
      highlight: false
    },
    {
      name: "Pro",
      price: "$29",
      period: "/mo",
      desc: "For serious candidates aiming for top tech.",
      features: ["Unlimited Mock Interviews", "Advanced ATS Bypass Engine", "FAANG Specific Roadmaps", "1-on-1 AI Mentorship", "Priority Support"],
      cta: "Upgrade to Pro",
      highlight: true
    },
    {
      name: "University",
      price: "Custom",
      desc: "For colleges and placement cells.",
      features: ["White-labeled Dashboard", "Batch Analytics", "Custom Skill Gaps", "Dedicated Account Manager"],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-black/40 border-t border-white/5">
      <div className="absolute left-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-3">Simple Pricing</h2>
          <h3 className="text-4xl font-bold mb-6">Invest in your <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Career Growth</span>.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className={`rounded-3xl p-8 relative ${
                plan.highlight 
                  ? 'bg-gradient-to-b from-primary/20 to-secondary/10 border-2 border-primary/50 shadow-[0_0_30px_rgba(37,99,235,0.2)]' 
                  : 'glass-panel border border-white/10'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full">
                  Most Popular
                </div>
              )}
              
              <h4 className="text-xl font-bold mb-2 text-white">{plan.name}</h4>
              <p className="text-sm text-gray-400 mb-6">{plan.desc}</p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black text-white">{plan.price}</span>
                {plan.period && <span className="text-sm text-gray-400 font-medium">{plan.period}</span>}
              </div>

              <button className={`w-full py-3 rounded-xl font-medium transition-all mb-8 ${
                plan.highlight 
                  ? 'bg-primary text-white hover:bg-primary/90 shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}>
                {plan.cta}
              </button>

              <div className="space-y-4">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-primary' : 'text-gray-500'}`} />
                    <span className="text-sm text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
