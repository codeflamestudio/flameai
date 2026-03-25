import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, MessageSquare, ExternalLink, Zap, Rocket, TrendingUp, Gem, Wrench, DollarSign, PhoneCall, Monitor, Brain, Cpu, Globe, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * CONFIGURAÇÕES DE CUSTOMIZAÇÃO
 * -----------------------------
 */
const BOT_CONFIG = {
  name: "Flame AI",
  brand: "CodeFlame Intelligence",
  whatsappNumber: "558594448513", 
  whatsappMessage: "Olá! Vim através do Flame AI e gostaria de um orçamento para meu projeto de Web Design.",
  
  // CORES (HEXADECIMAL)
  colors: {
    azure: "#263643",    // Cabeçalho e Botão Flutuante
    lightGray: "#f7f7f7", // Fundo das mensagens
    orange: "#fc7020",    // Mensagens do Bot e Destaques
    white: "#ffffff",
    textDark: "#333333"
  },

  // IMAGENS (PLACEHOLDERS)
  // Troque as URLs abaixo pelas suas imagens oficiais
  logoUrl: "/robot.png", 
  robotUrl: "/robot.png", 
};

/**
 * PERGUNTAS E RESPOSTAS AUTOMÁTICAS (COPYS PERSUASIVAS)
 * ----------------------------------------------------
 */
const FAQ_DATA = [
  {
    question: "Atrair Clientes",
    answer: "Excelente escolha! 🚀 Landing Pages de alta conversão são a nossa especialidade. Já ajudamos dezenas de empresas a triplicarem seus leads com estratégias de tráfego direto. Quer ver como podemos aplicar isso no seu negócio hoje?",
    icon: TrendingUp,
    label: "Atrair Clientes",
    options: ["Como funciona?", "Ver Exemplos", "Orçamento"],
    showWhatsapp: true,
    isMain: true
  },
  {
    question: "Profissionalizar Marca",
    answer: "Design de elite não é custo, é investimento. 💎 Uma marca amadora afasta o cliente ideal. Criamos identidades que impõem autoridade e permitem que você cobre mais caro. Vamos elevar seu posicionamento agora?",
    icon: Gem,
    label: "Profissionalizar Marca",
    options: ["Identidade Visual", "Rebranding", "Falar com Designer"],
    showWhatsapp: true,
    isMain: true
  },
  {
    question: "Serviços",
    answer: "Dominamos o ecossistema digital com soluções de alta performance. Qual desses serviços você tem interesse em escalar agora?",
    icon: Wrench,
    label: "Nossos Serviços",
    options: ["Landing Page de Alta Performance", "Site Institucional Premium", "Funil de Vendas com IA", "Gestão de Tráfego"],
    showWhatsapp: false,
    isMain: true
  },
  {
    question: "Preços",
    answer: "Trabalhamos com projetos personalizados de alto ROI. 📈 O valor depende da complexidade, mas garanto: o retorno sobre o investimento é nossa prioridade absoluta. Qual o tamanho do seu projeto?",
    icon: DollarSign,
    label: "Orçamento Rápido",
    options: ["Projeto Pequeno", "Projeto Médio", "Escala Enterprise"],
    showWhatsapp: true,
    isMain: true
  },
  {
    question: "Landing Page de Alta Performance",
    answer: "Nossas Landing Pages são projetadas para converter visitantes em clientes reais. Utilizamos gatilhos mentais, design persuasivo e carregamento ultra-rápido. Quer ver como podemos triplicar seus leads?",
    icon: Rocket,
    label: "Landing Pages",
    options: ["Ver Portfólio", "Como funciona?", "Orçamento"],
    showWhatsapp: true,
    isMain: false
  },
  {
    question: "Site Institucional Premium",
    answer: "Um site institucional é o cartão de visitas da sua empresa no mundo digital. Criamos experiências premium que transmitem autoridade e confiança imediata. Vamos profissionalizar sua presença online?",
    icon: Monitor,
    label: "Sites Premium",
    options: ["Funcionalidades", "Design Personalizado", "Orçamento"],
    showWhatsapp: true,
    isMain: false
  },
  {
    question: "Funil de Vendas com IA",
    answer: "Automatize sua jornada de vendas com inteligência artificial. Nossos funis qualificam leads 24/7, garantindo que você foque apenas no fechamento. Pronto para escalar suas vendas no automático?",
    icon: Zap,
    label: "Funis com IA",
    options: ["Exemplos de Funil", "Integrações", "Orçamento"],
    showWhatsapp: true,
    isMain: false
  },
  {
    question: "Gestão de Tráfego",
    answer: "Não adianta ter o melhor site se ninguém o vê. Nossa gestão de tráfego foca em trazer o público certo com o menor custo por lead possível. Quer dominar o Google e Meta Ads?",
    icon: TrendingUp,
    label: "Tráfego Pago",
    options: ["Google Ads", "Meta Ads", "Orçamento"],
    showWhatsapp: true,
    isMain: false
  },
  {
    question: "Orçamento",
    answer: "Para te passar um orçamento preciso, preciso entender um pouco mais sobre seu projeto. Qual o seu objetivo principal?",
    icon: DollarSign,
    label: "Orçamento",
    options: ["Vender Mais", "Autoridade de Marca", "Automação", "Menu Principal"],
    showWhatsapp: false,
    isMain: false
  },
  {
    question: "Menu Principal",
    answer: "Claro! Como posso ajudar você a escalar seu negócio hoje? Escolha uma das opções abaixo:",
    icon: MessageSquare,
    label: "Menu Principal",
    options: ["Atrair Clientes", "Profissionalizar Marca", "Nossos Serviços", "Orçamento Rápido"],
    showWhatsapp: false,
    isMain: false
  },
  {
    question: "Contato",
    answer: "Perfeito! Meu time de especialistas está pronto para analisar seu projeto agora mesmo. Clique no botão abaixo para iniciarmos sua transformação digital via WhatsApp.",
    icon: PhoneCall,
    label: "Falar com Especialista",
    showWhatsapp: true,
    isMain: true
  }
];

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
  isLink?: boolean;
  options?: string[];
}

interface ChatbotProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  initialMessage?: string;
}

export default function Chatbot({ isOpen, setIsOpen, initialMessage }: ChatbotProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
  };

  const [messages, setMessages] = useState<Message[]>([]);
  const [hasSentInitial, setHasSentInitial] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [selectedContext, setSelectedContext] = useState<string>("");

  useEffect(() => {
    if (isOpen && !hasSentInitial) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        const welcomeMsg: Message = {
          id: '1',
          text: initialMessage || "Oi! Como posso ajudá-lo?",
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages([welcomeMsg]);
        setIsTyping(false);
        
        setTimeout(() => {
          setIsTyping(true);
          setTimeout(() => {
            const strategyMsg: Message = {
              id: '2',
              text: "Qual dessas metas é sua prioridade hoje? Escolha abaixo para recebermos uma estratégia personalizada:",
              sender: 'bot',
              timestamp: new Date(),
              options: FAQ_DATA.filter(f => f.isMain && f.label !== "Falar com Especialista").map(f => f.label)
            };
            setMessages(prev => [...prev, strategyMsg]);
            setIsTyping(false);
          }, 1500);
        }, 800);

        setHasSentInitial(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, hasSentInitial, initialMessage]);

  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim() || isRateLimited) return;

    // Sanitização básica
    const sanitizedText = text.trim().substring(0, 500);

    const userMessage: Message = {
      id: Date.now().toString(),
      text: sanitizedText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setIsRateLimited(true);

    // Rate limit de 2 segundos
    setTimeout(() => setIsRateLimited(false), 2000);

    // Atualizar contexto para o WhatsApp
    const lowerText = sanitizedText.toLowerCase();
    const matchedFaq = FAQ_DATA.find(faq => 
      lowerText.includes(faq.question.toLowerCase()) || 
      faq.question.toLowerCase().includes(lowerText) ||
      lowerText.includes(faq.label.toLowerCase())
    );
    
    if (matchedFaq && matchedFaq.label !== "Menu Principal") {
      setSelectedContext(matchedFaq.label);
    } else if (!matchedFaq && text.length > 3) {
      // Se não for FAQ mas for uma mensagem longa, podemos considerar como interesse geral
      setSelectedContext(prev => prev || "Interesse Geral");
    }

    // Simular resposta do bot
    setTimeout(() => {
      processBotResponse(text);
      setIsTyping(false);
    }, 1500);
  };

  const processBotResponse = (userInput: string) => {
    const lowerInput = userInput.toLowerCase();

    // Easter Egg para Rachael
    if (lowerInput.includes('rachael')) {
      addBotMessage("Olá, Dra. Rachael! O sistema reconheceu sua presença. Saiba que você é a maior inspiração por trás de cada linha de código deste projeto. ❤️", false);
      return;
    }
    
    // Tentar encontrar uma resposta no FAQ
    const matchedFaq = FAQ_DATA.find(faq => 
      lowerInput.includes(faq.question.toLowerCase()) || 
      faq.question.toLowerCase().includes(lowerInput) ||
      faq.label.toLowerCase().includes(lowerInput)
    );

    if (matchedFaq) {
      addBotMessage(matchedFaq.answer, matchedFaq.showWhatsapp !== false, matchedFaq.options);
    } else {
      addBotMessage("Essa é uma ótima pergunta! Para te dar uma resposta mais precisa sobre seu projeto, que tal falarmos rapidinho no WhatsApp?", true);
    }
  };

  const addBotMessage = (text: string, suggestWhatsapp = true, options?: string[]) => {
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      options
    };

    setMessages(prev => [...prev, botMessage]);

    if (suggestWhatsapp) {
      setTimeout(() => {
        const whatsappLink: Message = {
          id: (Date.now() + 2).toString(),
          text: "🔥 FALAR COM ESPECIALISTA AGORA",
          sender: 'bot',
          timestamp: new Date(),
          isLink: true
        };
        setMessages(prev => [...prev, whatsappLink]);
      }, 600);
    }
  };

  const getWhatsappUrl = () => {
    let message = BOT_CONFIG.whatsappMessage;
    if (selectedContext) {
      message = `Olá! Vim através do Flame AI. Tenho interesse em: *${selectedContext}*. Gostaria de um orçamento personalizado.`;
    }
    return `https://wa.me/${BOT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans select-none" onContextMenu={(e) => e.preventDefault()}>
      {/* Botão Flutuante */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`relative shadow-[0_0_40px_rgba(0,0,0,0.5)] cursor-pointer flex items-center justify-center transition-all duration-500 border border-white/10 group overflow-hidden ${
          isOpen 
            ? 'w-12 h-12 md:w-16 md:h-16 rounded-full bg-orange-500' 
            : 'h-12 md:h-14 px-6 md:px-8 bg-[#0a0a0a] rounded-full'
        }`}
      >
        {isOpen ? (
          <X className="text-black w-6 h-6 md:w-8 md:h-8" />
        ) : (
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 md:h-3 md:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-green-500 shadow-[0_0_15px_rgba(34,197,94,1)]"></span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white text-[10px] md:text-sm font-display font-black uppercase tracking-[0.2em] whitespace-nowrap drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                {window.innerWidth < 768 ? 'FLAME AI' : 'FLAME AI: ATIVAR MOTOR DE VENDAS'}
              </span>
              <Rocket className="text-orange-500 w-4 h-4 md:w-5 md:h-5" />
            </div>
            
            {/* Shimmer Effect */}
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 pointer-events-none"
            />
          </div>
        )}
      </motion.button>

      {/* Janela de Chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 md:bottom-20 right-0 w-[calc(100vw-48px)] sm:w-[400px] max-h-[600px] h-[70vh] md:h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
          >
            {/* Header */}
            <div 
              style={{ backgroundColor: BOT_CONFIG.colors.azure }} 
              className="p-5 flex items-center gap-4 border-b border-white/5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
              
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center overflow-hidden border-2 border-white/20 shadow-[0_0_25px_rgba(252,112,32,0.5)] relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-transparent animate-pulse" />
                <img src={BOT_CONFIG.logoUrl} alt="Logo" className="w-full h-full object-contain p-1 relative z-10" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-white text-base leading-tight tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">{BOT_CONFIG.name}</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                  <p className="text-white/60 text-[8px] uppercase tracking-[0.1em] font-black">SISTEMA ONLINE: PRONTO PARA CONVERTER 🔥</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Mensagens */}
            <div 
              style={{ backgroundColor: BOT_CONFIG.colors.lightGray }}
              className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    {msg.sender === 'bot' && !msg.isLink && (
                      <div className="w-8 h-8 rounded-full bg-white flex-shrink-0 border border-orange-500/20 overflow-hidden shadow-sm">
                        <img src={BOT_CONFIG.robotUrl} alt="Bot" className="w-full h-full object-contain p-0.5" referrerPolicy="no-referrer" />
                      </div>
                    )}
                    
                    {msg.isLink ? (
                      <motion.a
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        href={getWhatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 bg-green-500 text-white px-6 py-4 rounded-2xl text-sm font-bold shadow-xl shadow-green-500/20 border-b-4 border-green-700 active:border-b-0 transition-all"
                      >
                        <MessageCircle size={18} />
                        {msg.text}
                      </motion.a>
                    ) : (
                      <div
                        style={{ 
                          background: msg.sender === 'user' 
                            ? '#1a262f' 
                            : '#ffffff',
                          color: msg.sender === 'user' ? '#ffffff' : '#1a262f'
                        }}
                        className={`p-4 rounded-2xl text-sm shadow-sm leading-relaxed font-medium border ${
                          msg.sender === 'user'
                            ? 'rounded-br-none border-white/10'
                            : 'rounded-bl-none border-gray-100 shadow-gray-200/50'
                        }`}
                      >
                        {msg.text}
                      </div>
                    )}
                  </div>

                  {/* Opções Interativas */}
                  {msg.options && msg.sender === 'bot' && (
                    <div className="grid grid-cols-2 gap-2 mt-3 ml-10 w-full max-w-[300px]">
                      {msg.options.map((option, i) => (
                        <motion.button
                          key={i}
                          whileHover={{ scale: 1.02, backgroundColor: "#fff", borderColor: "#fc7020" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSend(option)}
                          className="bg-white border border-gray-200 text-gray-800 px-3 py-2.5 rounded-xl text-[10px] font-bold shadow-sm hover:text-orange-500 transition-all text-center leading-tight flex items-center justify-center min-h-[40px]"
                        >
                          {option}
                        </motion.button>
                      ))}
                    </div>
                  )}

                  <span className="text-[9px] text-gray-400 mt-1 px-1 uppercase tracking-widest font-bold">
                    {msg.sender === 'user' ? 'Você' : BOT_CONFIG.name} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex-shrink-0 border border-gray-100 shadow-sm flex items-center justify-center">
                    <img src={BOT_CONFIG.robotUrl} alt="Bot" className="w-5 h-5 object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-gray-100 shadow-sm flex gap-1">
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Botões de Resposta Rápida (Apenas Categorias Principais) */}
            <div 
              className="px-4 py-3 flex overflow-x-auto gap-2 bg-white border-t border-gray-100 relative no-scrollbar"
            >
              {FAQ_DATA.filter(f => f.isMain).map((faq, idx) => {
                const Icon = faq.icon;
                return (
                  <motion.button
                    key={idx}
                    whileHover={{ 
                      scale: 1.05, 
                      backgroundColor: "#f3f4f6",
                      borderColor: "#e5e7eb"
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(faq.question)}
                    className="text-[10px] bg-gray-50 text-gray-700 px-4 py-2 rounded-full transition-all border border-gray-200 font-bold flex items-center gap-2 shadow-sm whitespace-nowrap flex-shrink-0"
                  >
                    <Icon size={12} className="text-orange-500" />
                    <span>{faq.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="p-4 bg-white flex gap-2 border-t border-gray-100"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Digite sua mensagem..."
                  className="w-full bg-gray-50 text-gray-900 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all border border-gray-200 placeholder:text-gray-400 font-medium"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={!inputValue.trim() || isRateLimited}
                className="w-11 h-11 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:shadow-none transition-all disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
