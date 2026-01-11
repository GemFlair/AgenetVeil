
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, EyeOff } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <span className="inline-block px-4 py-1 rounded-full glass border-[#10b981]/30 text-[#10b981] text-xs font-bold uppercase tracking-widest mb-6">
          Privacy Settlement Layer for AI Agents
        </span>
        <h1 className="text-5xl md:text-8xl font-extrabold text-white tracking-tighter mb-8 leading-[1.1]">
          THE <span className="text-[#10b981]">SHADOW LAYER</span> FOR THE <br />
          <span className="relative">
            AUTONOMOUS
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-[#10b981]/30" viewBox="0 0 300 20" preserveAspectRatio="none">
              <path d="M0,10 Q75,20 150,10 T300,10" fill="none" stroke="currentColor" strokeWidth="4" />
            </svg>
          </span> ECONOMY.
        </h1>
        <p className="max-w-2xl mx-auto text-white/60 text-lg md:text-xl mb-12 leading-relaxed">
          Protecting AI agents and humans from on-chain surveillance. 
          Secure, stealth, and invisible settlements natively on Solana.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="#auditor"
            whileHover={{ y: -5 }}
            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            Analyze Your Privacy
          </motion.a>
          <motion.button
            whileHover={{ y: -5 }}
            className="w-full sm:w-auto px-8 py-4 glass text-white font-bold rounded-xl flex items-center justify-center gap-2 border-white/20"
          >
            <EyeOff className="w-5 h-5" />
            Read Manifesto
          </motion.button>
        </div>
      </motion.div>

      {/* Decorative Matrix-like Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>
    </section>
  );
};

export default Hero;
