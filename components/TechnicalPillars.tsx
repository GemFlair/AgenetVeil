
import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, ShieldCheck } from 'lucide-react';

const pillars = [
  {
    title: "Stealth Settlements",
    desc: "Non-interactive Ed25519 handshake logic. Allows anyone to send you assets privately without your constant online presence.",
    icon: <Layers />,
    tags: ["Ed25519", "Meta-Handshake"]
  },
  {
    title: "ZK-Compression",
    desc: "Powered by Light Protocol. By compressing account states into a ZK-Merkle tree, we achieve near-zero gas fees for privacy operations.",
    icon: <Zap />,
    tags: ["ZK-Proof", "State Compression"]
  },
  {
    title: "Confidential Transfers",
    desc: "Leveraging SPL Token-2022. Transaction amounts are hidden from onlookers while maintaining cryptographic integrity.",
    icon: <ShieldCheck />,
    tags: ["Token-2022", "Confidentiality"]
  }
];

const TechnicalPillars: React.FC = () => {
  return (
    <section id="tech" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white">ENGINEERED FOR <span className="text-[#10b981]">STEALTH</span></h2>
          <p className="mt-4 text-white/40">The cryptographic foundation of the autonomous future.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 flex flex-col items-start gap-6 group hover:bg-[#111] transition-all"
            >
              <div className="p-4 bg-[#10b981]/10 rounded-2xl text-[#10b981] group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">{pillar.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
              <div className="mt-auto pt-6 flex flex-wrap gap-2">
                {pillar.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="px-3 py-1 bg-white/5 text-white/40 text-[10px] font-bold uppercase rounded-md tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalPillars;
