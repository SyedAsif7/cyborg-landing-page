import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ChevronRight, Cpu, Activity, Shield } from 'lucide-react';
import { Button, GlitchText } from './ui/index.jsx';

const BackgroundBeams = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="var(--cyborg-neon)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {[...Array(6)].map((_, i) => (
          <motion.rect
            key={i}
            initial={{ x: "-100%", y: `${15 + i * 15}%` }}
            animate={{ x: "200%" }}
            transition={{
              duration: 5 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1.5
            }}
            width="200px"
            height="1px"
            fill="url(#beamGrad)"
          />
        ))}
      </svg>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <BackgroundBeams />
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-20"></div>
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyborg-neon/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyborg-cyan/10 rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass border border-cyborg-neon/30 text-cyborg-neon text-xs font-orbitron mb-6">
              <Zap size={12} className="animate-pulse" />
              <span className="tracking-widest">SYSTEM VERSION 4.0.2 IS LIVE</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black font-orbitron leading-tight mb-6 tracking-tighter">
              EVOLVE BEYOND <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyborg-neon to-cyborg-cyan text-glow-neon">
                <GlitchText text="BIOLOGY" />
              </span>
            </h1>
            <p className="text-gray-400 text-lg mb-10 max-w-lg font-rajdhani leading-relaxed">
              Integrate cutting-edge neural interfaces and cybernetic augmentations. 
              The boundary between human and machine is fading. Are you ready to upgrade?
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button variant="primary" className="cursor-none">
                GET AUGMENTED <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="glass" className="cursor-none">
                VIEW SPECS
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 border-2 border-cyborg-neon/20 rounded-full animate-pulse-slow"></div>
              <div className="absolute inset-4 border border-cyborg-cyan/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                  className="w-64 h-64 bg-gradient-to-br from-cyborg-neon/20 to-cyborg-cyan/20 glass rounded-2xl flex items-center justify-center border border-cyborg-neon/40 shadow-[0_0_50px_rgba(0,255,159,0.2)]"
                >
                  <Cpu size={120} className="text-cyborg-neon animate-pulse" />
                </motion.div>
              </div>

              {[
                { icon: <Activity />, top: '10%', right: '10%', label: 'NEURAL' },
                { icon: <Shield />, bottom: '20%', left: '0%', label: 'CORE' },
                { icon: <Zap />, top: '40%', left: '-5%', label: 'POWER' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity }}
                  className="absolute glass p-3 rounded-lg border border-white/10 flex items-center space-x-3"
                  style={{ top: item.top, bottom: item.bottom, left: item.left, right: item.right }}
                >
                  <div className="text-cyborg-neon">{item.icon}</div>
                  <div className="text-[10px] font-orbitron uppercase tracking-tighter">{item.label} ACTIVE</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
