import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CekKelulusan from './components/CekKelulusan';
import SchoolMessage from './components/SchoolMessage';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [bypassCountdown, setBypassCountdown] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3F5F7] dark:bg-[#0f172a] text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-blue-500/10 antialiased overflow-x-hidden relative">
      {/* Clean Minimalism Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-orange-500/10 dark:bg-orange-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] left-[-5%] w-[500px] h-[500px] bg-amber-500/10 dark:bg-amber-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[20%] w-[350px] h-[350px] bg-orange-400/5 dark:bg-orange-500/2 rounded-full blur-[100px]" />
      </div>

      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section with Logo and Timer */}
      <Hero
        bypassCountdown={bypassCountdown}
        setBypassCountdown={setBypassCountdown}
      />

      {/* Graduation Results Lookup Section */}
      <CekKelulusan bypassCountdown={bypassCountdown} />

      {/* Warm Guidance School Message */}
      <SchoolMessage />

      {/* Bottom Footer */}
      <Footer />

      {/* Back-To-Top Button Component */}
      <ScrollToTop />
    </div>
  );
}

