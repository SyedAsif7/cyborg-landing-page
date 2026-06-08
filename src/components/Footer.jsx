import React from 'react';
import { Cpu } from 'lucide-react';
import { socialLinks, footerLinks } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-cyborg-black pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyborg-red via-cyborg-neon to-cyborg-cyan"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-cyborg-neon rounded flex items-center justify-center shadow-[0_0_15px_rgba(0,255,159,0.3)]">
                <Cpu className="text-black" size={24} />
              </div>
              <span className="text-2xl font-bold font-orbitron tracking-tighter uppercase">
                CY<span className="text-cyborg-neon">BORG</span>
              </span>
            </div>
            <p className="text-gray-500 max-w-sm mb-10 font-rajdhani text-lg leading-relaxed">
              The leading provider of cybernetic enhancements since 2077. 
              Engineering the future of human evolution through advanced neural integration.
            </p>
            <div className="flex space-x-5">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={i} 
                    href={social.href} 
                    className="p-3 glass rounded-full hover:text-cyborg-neon hover:border-cyborg-neon/50 transition-all duration-300 group"
                  >
                    <Icon size={20} className="group-hover:scale-110 transition-transform" />
                  </a>
                );
              })}
            </div>
          </div>
          
          <div>
            <h4 className="font-orbitron font-bold mb-8 text-sm uppercase tracking-[0.2em] text-white">RESOURCES</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-rajdhani">
              {footerLinks.resources.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-cyborg-neon transition-colors duration-300 flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-cyborg-neon mr-0 group-hover:mr-2 transition-all"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron font-bold mb-8 text-sm uppercase tracking-[0.2em] text-white">COMPANY</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-rajdhani">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-cyborg-cyan transition-colors duration-300 flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-cyborg-cyan mr-0 group-hover:mr-2 transition-all"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-orbitron tracking-[0.1em]">
          <p>© 2026 CYBORG INDUSTRIES. ALL SYSTEMS NOMINAL. HUMANITY UPGRADED.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-cyborg-neon rounded-full mr-2 animate-pulse"></span>
              SECURE ENCRYPTION ACTIVE
            </span>
            <span className="text-cyborg-neon border border-cyborg-neon/20 px-2 py-1 rounded">v4.0.2-STABLE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
