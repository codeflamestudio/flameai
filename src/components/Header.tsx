import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
  onStartNow: () => void;
}

export default function Header({ isScrolled, onStartNow }: HeaderProps) {
  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#1a262f]/95 backdrop-blur-xl py-3 md:py-4 shadow-2xl border-b border-white/5' : 'bg-transparent py-4 md:py-8'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4 md:gap-16">
          <div className="flex items-center gap-2 md:gap-3 group cursor-pointer">
            <div className="w-10 h-10 md:w-16 md:h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <img src="/robot.png" alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <span className="text-lg md:text-2xl font-display font-black tracking-tight uppercase text-white">CODEFLAME</span>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-10">
          <button 
            onClick={onStartNow}
            className="group relative px-4 md:px-7 py-2 md:py-2.5 bg-orange-500 text-white rounded-lg font-black text-[8px] md:text-[10px] uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-500 shadow-xl hover:shadow-white/10"
          >
            Iniciar Projeto
          </button>
        </div>
      </div>
    </header>
  );
}
