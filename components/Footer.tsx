
import React from 'react';
import { Twitter, Github, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col gap-4">
          <div className="text-2xl font-bold tracking-tighter text-white">
            AGENT<span className="text-[#10b981]">VEIL</span>
          </div>
          <p className="text-white/30 text-sm max-w-xs">
            The standard for private, autonomous settlements on high-performance blockchains.
          </p>
        </div>

        <div className="flex gap-8">
          <a href="#" className="text-white/40 hover:text-[#10b981] transition-colors"><Twitter className="w-5 h-5" /></a>
          <a href="#" className="text-white/40 hover:text-[#10b981] transition-colors"><Github className="w-5 h-5" /></a>
          <a href="#" className="text-white/40 hover:text-[#10b981] transition-colors"><Globe className="w-5 h-5" /></a>
        </div>

        <div className="text-white/20 text-xs font-medium uppercase tracking-[0.2em]">
          © 2026 AgentVeil Protocol
        </div>
      </div>
    </footer>
  );
};

export default Footer;
