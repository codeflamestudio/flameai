import React, { useState, useEffect, useRef } from 'react';
import Chatbot from './components/Chatbot';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';
import ManualPDF from './components/ManualPDF';
import { ArrowUp, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simular carregamento inicial
    const timer = setTimeout(() => setIsLoading(false), 2000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };

    // Proteção contra inspeção de elemento
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Bloquear F12
      if (e.key === 'F12') e.preventDefault();
      
      // Bloquear Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault();
      }
      
      // Bloquear Ctrl+U (Ver código fonte)
      if (e.ctrlKey && e.key === 'u') e.preventDefault();
      
      // Bloquear Ctrl+S (Salvar página)
      if (e.ctrlKey && e.key === 's') e.preventDefault();
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    // Mensagem de aviso no console
    console.log('%cCODEFLAME INTELLIGENCE', 'color: #f97316; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 0px #000;');
    console.log('%cProteção de Elite Ativada. Tentativas de intrusão são monitoradas.', 'color: #888; font-size: 14px;');

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleStartNow = () => {
    setIsChatOpen(true);
  };

  if (showManual) {
    return (
      <div className="bg-gray-100 min-h-screen">
        <div className="fixed top-4 right-4 z-50 flex gap-2 print:hidden">
          <button 
            onClick={() => window.print()}
            className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-orange-600 transition-colors flex items-center gap-2"
          >
            <FileText size={18} />
            Salvar como PDF
          </button>
          <button 
            onClick={() => setShowManual(false)}
            className="bg-gray-900 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-black transition-colors"
          >
            Voltar ao Site
          </button>
        </div>
        <ManualPDF />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-orange-500/30 font-sans overflow-x-hidden" ref={containerRef}>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center gap-6"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 border-2 border-orange-500/20 border-t-orange-500 rounded-full shadow-[0_0_30px_rgba(252,112,32,0.3)]"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-orange-500 font-display font-black tracking-[0.3em] uppercase text-xs"
            >
              CodeFlame Intelligence
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Header isScrolled={isScrolled} onStartNow={handleStartNow} />

      <Hero onStartNow={handleStartNow} />

      <Services />

      <About />

      {/* Chatbot Component */}
      <Chatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      
      <Footer onShowManual={() => setShowManual(true)} />

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1, backgroundColor: "#fc7020" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-[#1a262f] border border-white/10 rounded-full flex items-center justify-center text-white shadow-2xl transition-colors"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
