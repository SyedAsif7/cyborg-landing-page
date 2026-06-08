import React from 'react';

export const GlitchText = ({ text, className = "" }) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -translate-x-[2px] -translate-y-[2px] text-cyborg-red opacity-0 group-hover:opacity-70 transition-opacity z-0 animate-pulse">
        {text}
      </span>
      <span className="absolute top-0 left-0 translate-x-[2px] translate-y-[2px] text-cyborg-cyan opacity-0 group-hover:opacity-70 transition-opacity z-0 animate-pulse">
        {text}
      </span>
    </div>
  );
};

export const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const baseStyles = "px-8 py-4 font-orbitron font-bold rounded-sm transition-all duration-300 flex items-center justify-center group";
  
  const variants = {
    primary: "bg-cyborg-neon text-black hover:shadow-[0_0_25px_rgba(0,255,159,0.5)] transform hover:-translate-y-1",
    outline: "border border-cyborg-neon text-cyborg-neon hover:bg-cyborg-neon hover:text-black neon-border",
    glass: "glass text-white hover:bg-white/10 border border-white/10"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const SectionTitle = ({ children, subtitle, highlight }) => {
  return (
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-bold font-orbitron mb-4 uppercase tracking-tight">
        {children} <span className="text-cyborg-neon">{highlight}</span>
      </h2>
      {subtitle && <p className="text-gray-400 max-w-2xl mx-auto font-rajdhani">{subtitle}</p>}
    </div>
  );
};
