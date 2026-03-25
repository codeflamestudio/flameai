import React from 'react';
import { motion } from 'motion/react';

export function FloatingIcon({ icon, delay, x, y }: { icon: React.ReactNode, delay: number, x: string, y: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + delay * 0.2, duration: 0.5 }}
      style={{ left: '50%', top: '50%', x, y }}
      className="absolute z-30 hidden md:flex"
    >
      <motion.div
        animate={{ 
          y: [0, -8, 0], 
          rotate: [0, 3, -3, 0],
          boxShadow: [
            "0 0 20px rgba(252,112,32,0.1)",
            "0 0 40px rgba(252,112,32,0.3)",
            "0 0 20px rgba(252,112,32,0.1)"
          ]
        }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="w-16 h-16 bg-[#0a0a0a]/80 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center justify-center text-orange-500 shadow-2xl relative group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {React.cloneElement(icon as React.ReactElement, { size: 32, className: "drop-shadow-[0_0_8px_rgba(252,112,32,0.5)]" })}
      </motion.div>
    </motion.div>
  );
}
