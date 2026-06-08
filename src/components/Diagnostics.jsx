import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { diagnosticMessages } from '../constants';
import { SectionTitle } from './ui/index.jsx';

const Diagnostics = () => {
  const [logs, setLogs] = useState([]);
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < diagnosticMessages.length) {
        setLogs(prev => [...prev, { id: i, text: diagnosticMessages[i] }]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 1500);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-cyborg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-orbitron mb-6 uppercase tracking-tight">
              SYSTEM <span className="text-cyborg-cyan">DIAGNOSTICS</span>
            </h2>
            <p className="text-gray-400 mb-8 font-rajdhani text-lg leading-relaxed">
              Monitor your cybernetic health in real-time with our advanced diagnostic dashboard. 
              Stay ahead of malfunctions and optimize your performance with precision data telemetry.
            </p>
            <ul className="space-y-6">
              {[
                { label: 'Neural Stability', value: '98%', color: 'text-cyborg-cyan' },
                { label: 'Power Consumption', value: 'OPTIMAL', color: 'text-cyborg-neon' },
                { label: 'Uplink Integrity', value: 'SECURE', color: 'text-cyborg-purple' }
              ].map((item, i) => (
                <li key={i} className="flex flex-col space-y-2">
                  <div className="flex justify-between items-center font-orbitron text-xs tracking-widest uppercase">
                    <span className="text-gray-400">{item.label}</span>
                    <span className={item.color}>{item.value}</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                      className={`h-full bg-gradient-to-r from-transparent to-current ${item.color.replace('text-', 'bg-')}`}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-6 rounded-lg border border-cyborg-cyan/20 font-mono text-xs md:text-sm h-[350px] overflow-hidden relative shadow-[0_0_40px_rgba(0,243,255,0.1)]"
          >
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-cyborg-red/50 animate-pulse"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-cyborg-neon/50"></div>
              </div>
              <div className="text-gray-500 uppercase tracking-widest text-[10px]">root@cyborg_system:~</div>
            </div>
            <div className="space-y-3">
              <AnimatePresence>
                {logs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex space-x-3"
                  >
                    <span className="text-cyborg-neon font-bold">[OK]</span>
                    <span className="text-gray-300">{log.text}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <motion.div 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-2 h-4 bg-cyborg-neon inline-block align-middle ml-1"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-cyborg-black/90 to-transparent pointer-events-none"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Diagnostics;
