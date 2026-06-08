import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Components
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import Diagnostics from './components/Diagnostics';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-cyborg-black min-h-screen text-white selection:bg-cyborg-neon selection:text-black cursor-none">
      <CustomCursor />
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-cyborg-neon z-[60] origin-left shadow-[0_0_10px_rgba(0,255,159,0.5)]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Stats />
        <Features />
        <Diagnostics />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
