import React from 'react';
import { FileText, Instagram, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onShowManual?: () => void;
}

export default function Footer({ onShowManual }: FooterProps) {
  return (
    <footer className="py-24 bg-[#1a262f] text-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-24 h-24 flex items-center justify-center">
              <img src="/robot.png" alt="Logo" className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(252,112,32,0.3)]" referrerPolicy="no-referrer" />
            </div>
            <span className="text-3xl font-display font-black tracking-tighter uppercase text-white">CODEFLAME</span>
          </div>
          <p className="font-bold text-white/60 mb-4 tracking-[0.6em] uppercase text-xs">CodeFlame Intelligence</p>
          <div className="w-12 h-1 bg-orange-500 mx-auto mb-8 rounded-full" />
          
          <div className="flex gap-8 mb-12">
            <a href="https://instagram.com/codeflamepro" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-orange-500 transition-colors">
              <Instagram size={24} />
            </a>
            <a href="mailto:studiocodeflame@gmail.com" className="text-white/40 hover:text-orange-500 transition-colors">
              <Mail size={24} />
            </a>
            <a href="tel:+5585994448513" className="text-white/40 hover:text-orange-500 transition-colors">
              <Phone size={24} />
            </a>
          </div>

          {onShowManual && (
            <button 
              onClick={onShowManual}
              className="mb-8 flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors font-bold uppercase text-[10px] tracking-widest border border-orange-500/30 px-4 py-2 rounded-full"
            >
              <FileText size={14} />
              Gerar Manual do Proprietário (PDF)
            </button>
          )}

          <p className="text-[10px] text-white/20 uppercase tracking-widest">© 2026 Todos os direitos reservados. Domine seu mercado ou seja devorado por ele.</p>
          <p className="text-[8px] text-white/5 mt-4 select-none pointer-events-none italic tracking-widest">
            Inspirado pela luz de Rachael Porfirio
          </p>
        </div>
      </div>
    </footer>
  );
}
