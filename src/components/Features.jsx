import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { features } from '../constants';
import { SectionTitle } from './ui/index.jsx';

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass p-8 rounded-xl border border-white/5 hover:border-cyborg-neon/30 transition-all group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={80} />
    </div>
    <div className="w-16 h-16 bg-cyborg-grey rounded-lg flex items-center justify-center mb-6 text-cyborg-neon group-hover:bg-cyborg-neon group-hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,255,159,0.1)] group-hover:shadow-[0_0_25px_rgba(0,255,159,0.4)]">
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-bold font-orbitron mb-4 tracking-tight uppercase">{title}</h3>
    <p className="text-gray-400 font-rajdhani leading-relaxed">{desc}</p>
    <div className="mt-6 flex items-center text-cyborg-neon text-sm font-orbitron opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer tracking-widest uppercase">
      LEARN MORE <ChevronRight size={16} className="ml-1" />
    </div>
  </motion.div>
);

const Features = () => {
  return (
    <section id="features" className="py-24 bg-cyborg-dark relative">
      <div className="container mx-auto px-6">
        <SectionTitle 
          highlight="AUGMENTS"
          subtitle="Precision-engineered cybernetic enhancements designed for the modern era. Upgrade your biological limitations with state-of-the-art technology."
        >
          NEXT-GEN
        </SectionTitle>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <FeatureCard key={i} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
