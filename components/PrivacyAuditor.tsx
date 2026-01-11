
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, AlertTriangle, CheckCircle, Fingerprint, Activity } from 'lucide-react';

const PrivacyAuditor: React.FC = () => {
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState<'idle' | 'scanning' | 'results'>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');

  const scanSteps = [
    "Scrutinizing Signatures...",
    "Tracing Token-2022 Extensions...",
    "Analyzing Behavioral Metadata...",
    "Querying Public RPC Nodes...",
    "Generating Threat Assessment..."
  ];

  const startScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;
    setStatus('scanning');
    setScanProgress(0);
  };

  useEffect(() => {
    if (status === 'scanning') {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setTimeout(() => setStatus('results'), 500);
        }
        setScanProgress(progress);
        setCurrentStep(scanSteps[Math.floor((progress / 100) * scanSteps.length)]);
      }, 300);
      return () => clearInterval(interval);
    }
  }, [status]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">PRIVACY <span className="text-[#10b981]">LENS</span></h2>
        <p className="text-white/50">Run a diagnostic scan on your Solana identity to see what AI agents can see.</p>
      </div>

      <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden border-[#10b981]/20">
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.form 
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={startScan}
              className="space-y-6"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="text"
                  placeholder="Enter Solana Wallet Address (e.g. 8xJ...)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[#10b981] transition-all"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-[#10b981] text-black font-bold rounded-xl hover:shadow-[0_0_25px_#10b98166] transition-all"
              >
                Scan My On-Chain Shadow
              </button>
            </motion.form>
          )}

          {status === 'scanning' && (
            <motion.div 
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-10"
            >
              <div className="w-24 h-24 mb-6 relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-[#10b981]/20 border-t-[#10b981] rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Fingerprint className="w-10 h-10 text-[#10b981]" />
                </div>
              </div>
              <div className="w-full max-w-md bg-white/5 h-2 rounded-full overflow-hidden mb-4">
                <motion.div 
                  className="bg-[#10b981] h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${scanProgress}%` }}
                />
              </div>
              <p className="mono text-xs text-[#10b981] uppercase tracking-widest animate-pulse">{currentStep}</p>
            </motion.div>
          )}

          {status === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl">
                <div>
                  <h3 className="text-red-500 font-bold text-xl flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6" /> CRITICAL EXPOSURE
                  </h3>
                  <p className="text-white/60 text-sm">Your on-chain behavior is 78% traceable by heuristic agents.</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-red-500">22/100</div>
                  <div className="text-[10px] text-red-500/70 uppercase font-bold">Privacy Score</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: "USDC Payroll Leak", icon: <Activity />, desc: "Recurring inbound transfers reveal employer source." },
                  { title: "Exchange Linkage", icon: <Search />, desc: "KYC'd CEX account linked to this public key." },
                  { title: "Behavioral Print", icon: <Fingerprint />, desc: "Time-of-day activity maps to GMT-5 timezone." }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="text-[#10b981] mb-2">{item.icon}</div>
                    <div className="font-bold text-white text-sm mb-1">{item.title}</div>
                    <p className="text-white/40 text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setStatus('idle')}
                className="w-full py-3 glass border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all text-sm"
              >
                Scan Another Address
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PrivacyAuditor;
