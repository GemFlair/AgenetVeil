
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PrivacyAuditor from './components/PrivacyAuditor';
import Manifesto from './components/Manifesto';
import ShieldFlow from './components/ShieldFlow';
import TechnicalPillars from './components/TechnicalPillars';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-[#10b981] selection:text-black">
      {/* Background visual elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,_#10b98122,_transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,_#10b98111,_transparent_40%)]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <section id="auditor" className="py-24 px-6">
            <PrivacyAuditor />
          </section>
          <Manifesto />
          <ShieldFlow />
          <TechnicalPillars />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
