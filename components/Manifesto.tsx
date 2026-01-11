
import React from 'react';
import { motion } from 'framer-motion';

const Manifesto: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-[#070707]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-5xl text-center"
      >
        <span className="text-[#10b981] mono text-xs uppercase tracking-[0.4em] mb-12 block">The Manifesto</span>
        <blockquote className="text-3xl md:text-6xl font-light leading-snug tracking-tight text-white/90">
          "Privacy is <span className="text-white font-bold italic">necessary</span> for an open society in the electronic age... <br className="hidden md:block" />
          Privacy is not secrecy. A private matter is something one doesn't want the whole world to know, but a secret matter is something one doesn't want anybody to know."
        </blockquote>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "100px" }}
          transition={{ delay: 0.5, duration: 1 }}
          className="h-1 bg-[#10b981] mx-auto mt-12"
        />
        <p className="mt-8 text-white/40 italic font-medium">— Cypherpunk Manifesto, 1993</p>
      </motion.div>
    </section>
  );
};

export default Manifesto;
