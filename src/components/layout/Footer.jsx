import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-12 bg-surface/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-white text-xs shadow-[0_0_10px_rgba(37,99,235,0.3)]">
              OS
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Interview<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">OS</span></span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Democratizing world-class career guidance using AI. From student to top tech offer.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-primary transition-colors">AI Placement Coach</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Resume Analyzer</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Interview Simulator</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-primary transition-colors">DSA Roadmaps</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Success Stories</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm text-gray-500 mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} InterviewOS AI. All rights reserved.
        </div>
        <div className="flex gap-4">
          {/* Social Icons would go here */}
          <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer">
            <span className="text-xs text-gray-400">X</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer">
            <span className="text-xs text-gray-400">in</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
