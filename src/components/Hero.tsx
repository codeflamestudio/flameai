import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Brain, Cpu, Globe, Database, Zap, Monitor, Code, Search } from 'lucide-react';
import { FloatingIcon } from './ui/FloatingIcon';

interface HeroProps {
  onStartNow: () => void;
}

export default function Hero({ onStartNow }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const robotRotateX = useTransform(smoothY, [-300, 300], [10, -10]);
  const robotRotateY = useTransform(smoothX, [-300, 300], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center px-4 md:px-6 pt-24 md:pt-32 pb-32 md:pb-48 overflow-hidden hero-gradient">
      {/* Dynamic Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5
            }}
            animate={{ 
              y: ["-10%", "110%"],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 10 + Math.random() * 20, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute w-1 h-1 bg-orange-500 rounded-full blur-[1px]"
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 md:h-48 z-10">
        <div className="absolute inset-0 cloud-mask opacity-50 md:opacity-100" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 md:gap-16 items-center relative z-20">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.7, x: 0 }}
            className="text-[10px] md:text-sm font-bold tracking-[0.2em] uppercase mb-4 text-orange-400"
          >
            FLAME AI: ENGENHARIA DIGITAL DE ALTA PERFORMANCE
          </motion.p>
          
          <h1 className="text-5xl md:text-8xl font-display font-black leading-[0.9] tracking-tight uppercase mb-8">
            CODEFLAME <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-red-600">
              INTELLIGENCE
            </span>
          </h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-white/80 mb-12 max-w-xl leading-relaxed font-medium"
          >
            Não é um chatbot. É uma tecnologia de elite. O Flame AI utiliza o motor CodeFlame para identificar, educar e converter leads com precisão cirúrgica.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button 
              onClick={onStartNow}
              className="group relative px-10 md:px-16 py-4 md:py-6 bg-orange-500 text-white rounded-xl font-black text-sm md:text-lg uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-all duration-500 shadow-[0_20px_80px_rgba(252,112,32,0.2)] hover:shadow-white/20 hover:-translate-y-1"
            >
              <span className="relative z-10">Iniciar Projeto Agora</span>
              
              {/* Subtle Inner Glow */}
              <div className="absolute inset-0 rounded-xl border border-white/20 group-hover:border-white/40 transition-colors" />
            </button>
          </motion.div>
        </div>

        <motion.div
          style={{ 
            rotateX: robotRotateX, 
            rotateY: robotRotateY,
            transformStyle: "preserve-3d"
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center perspective-1000 mt-12 lg:mt-0"
        >
          <div className="relative z-20 w-[280px] h-[280px] md:w-[450px] md:h-[450px] flex items-center justify-center">
            {/* Energy Arcs */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none opacity-40">
              <motion.circle
                cx="50%" cy="50%" r="45%"
                fill="none"
                stroke="url(#arcGradient)"
                strokeWidth="2"
                strokeDasharray="100 1000"
                animate={{ strokeDashoffset: [0, -1100] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <defs>
                <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>

            {/* Neural Core Visual with Rotating Icons */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-orange-500/10 rounded-full"
            >
              {/* Icon on Outer Ring - Brain (Intelligence) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                    <FloatingIcon icon={<Brain />} delay={0} x="0" y="0" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-12 border border-orange-500/20 rounded-full"
            >
              {/* Icon on Middle Ring - Cpu (Processing) */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                    <FloatingIcon icon={<Cpu />} delay={1} x="0" y="0" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-24 border-2 border-orange-500/30 rounded-full flex items-center justify-center"
            >
              {/* Icon on Inner Ring - Globe (Global Leads) */}
              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                    <FloatingIcon icon={<Globe />} delay={2} x="0" y="0" />
                  </div>
                </motion.div>
              </div>
              <div className="w-4 h-4 bg-orange-500 rounded-full shadow-[0_0_20px_rgba(252,112,32,1)]" />
            </motion.div>

            {/* Extra Orbit for 4th Icon - Database (Data Engine) */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-40px] border border-white/5 rounded-full"
            >
              <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                    <FloatingIcon icon={<Database />} delay={3} x="0" y="0" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Central Glow Core */}
            <div className="relative w-64 h-64 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute w-32 h-32 bg-orange-500/40 rounded-full blur-2xl" />
            
            {/* The "Brain" or "Core" element - Now just the Logo */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotateY: [0, 15, -15, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute z-20 w-48 h-48 md:w-72 md:h-72 flex items-center justify-center"
            >
              <img 
                src="/robot.png" 
                alt="CodeFlame Logo" 
                className="w-full h-full object-contain drop-shadow-[0_0_60px_rgba(252,112,32,0.5)]"
                referrerPolicy="no-referrer"
              />
              
              {/* Subtle Glow behind logo */}
              <div className="absolute inset-0 bg-orange-500/10 blur-3xl rounded-full -z-10" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
