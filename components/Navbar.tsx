
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ChevronRight } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-full border border-white/10">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-[#10b981] rounded flex items-center justify-center shadow-[0_0_15px_#10b98166]">
            <Shield className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            AGENT<span className="text-[#10b981]">VEIL</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <a href="#auditor" className="hover:text-white transition-colors">Privacy Auditor</a>
          <a href="#flow" className="hover:text-white transition-colors">Architecture</a>
          <a href="#tech" className="hover:text-white transition-colors">Technical Pillars</a>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group px-6 py-2 bg-[#10b981] text-black font-bold rounded-full overflow-hidden"
        >
          <motion.div
            animate={{ 
              boxShadow: ["0 0 0px #10b981", "0 0 20px #10b981", "0 0 0px #10b981"] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full"
          />
          <span className="relative flex items-center gap-2">
            Launch Shield <ChevronRight className="w-4 h-4" />
          </span>
        </motion.button>
      </div>
    </nav>
  );
};

export default Navbar;
