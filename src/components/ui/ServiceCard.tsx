import React from 'react';
import { motion } from 'motion/react';

export function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white p-10 rounded-t-[48px] rounded-b-2xl border border-black/5 shadow-2xl group transition-all duration-500"
    >
      <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mb-8 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
        {React.cloneElement(icon as React.ReactElement, { size: 32 })}
      </div>
      <h3 className="text-2xl font-black mb-4 uppercase tracking-tight text-[#1a262f]">{title}</h3>
      <p className="text-black/50 font-medium leading-relaxed group-hover:text-black/80 transition-colors">{description}</p>
    </motion.div>
  );
}
