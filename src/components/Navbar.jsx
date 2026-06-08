import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Menu, X } from 'lucide-react';
import { navLinks } from '../constants';
import { Button } from './ui/index.jsx';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2"
        >
          <div className="w-10 h-10 bg-cyborg-neon rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,255,159,0.5)]">
            <Cpu className="text-black" size={24} />
          </div>
          <span className="text-2xl font-bold font-orbitron tracking-tighter uppercase">CY<span className="text-cyborg-neon">BORG</span></span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`} 
              className="text-sm font-medium hover:text-cyborg-neon transition-colors font-orbitron uppercase tracking-widest cursor-none"
            >
              {link.label}
            </a>
          ))}
          <Button variant="outline" className="px-6 py-2 text-sm cursor-none">
            INITIATE
          </Button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="text-lg font-orbitron hover:text-cyborg-neon uppercase" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
              <Button variant="primary" className="w-full">
                INITIATE
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
