import React from 'react';
import { stats } from '../constants';

const Stats = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-cyborg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-3xl md:text-5xl font-bold font-orbitron text-cyborg-neon mb-2 group-hover:text-cyborg-cyan transition-colors duration-500">
                {stat.value}
              </div>
              <div className="text-xs font-orbitron text-gray-500 tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
