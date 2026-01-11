
import React from 'react';
import { motion } from 'framer-motion';
import { Key, Send, Bot } from 'lucide-react';

const steps = [
  {
    icon: <Key className="w-8 h-8" />,
    title: "Generate Meta-Address",
    desc: "Create a permanent private identity using ElGamal encryption keys. Your master address never appears on-chain.",
    color: "#10b981"
  },
  {
    icon: <Send className="w-8 h-8" />,
    title: "Receive Stealth Assets",
    desc: "Senders use one-time 'Stealth Addresses' that break the causal link between your wallet and the asset source.",
    color: "#10b981"
  },
  {
    icon: <Bot className="w-8 h-8" />,
    title: "Autonomous Settlement",
    desc: "AI agents execute programmable payments with zero behavioral leakage. Complete settlement in total anonymity.",
    color: "#10b981"
  }
];

const ShieldFlow: React.FC = () => {
  return (
    <section id="flow" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4">
            THE <span className="text-[#10b981]">SHIELD</span> FLOW
          </h2>
          <p className="text-white/50 max-w-xl">How AgentVeil decouples identity from activity on the Solana blockchain.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 z-0" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="relative z-10 p-8 glass rounded-3xl border-white/5 hover:border-[#10b981]/40 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-[#10b981] mb-6 group-hover:shadow-[0_0_15px_#10b98144] transition-all">
                {step.icon}
              </div>
              <div className="text-[#10b981] mono text-xs font-bold mb-4">PHASE 0{idx + 1}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed text-sm">{step.desc}</p>
              
              <div className="mt-8 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Encrypted Ready</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShieldFlow;
