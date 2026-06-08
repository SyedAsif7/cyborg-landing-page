import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/index.jsx';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyborg-neon/5"></div>
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyborg-neon/10 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyborg-cyan/10 rounded-full blur-[100px]"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-12 md:p-24 rounded-[2rem] border border-cyborg-neon/20 max-w-5xl mx-auto relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyborg-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          <h2 className="text-4xl md:text-6xl font-bold font-orbitron mb-8 uppercase tracking-tighter">
            READY TO <span className="text-glow-neon text-cyborg-neon">TRANSCEND?</span>
          </h2>
          <p className="text-gray-400 mb-12 text-lg md:text-xl max-w-2xl mx-auto font-rajdhani">
            Join the elite 1% who have already upgraded their biological hardware. 
            Limited slots available for the next augmentation cycle.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button variant="primary" className="px-12 py-5 text-lg cursor-none">
              APPLY NOW
            </Button>
            <Button variant="glass" className="px-12 py-5 text-lg cursor-none">
              CONSULT EXPERT
            </Button>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8 text-[10px] font-orbitron text-gray-500 tracking-[0.2em] uppercase">
            <span>Slots remaining: 12</span>
            <span>Next cycle: 48h 12m</span>
            <span>Encryption: Active</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
