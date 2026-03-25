import React from 'react';
import { Bot, CheckCircle2, Code2, Palette, ShieldCheck, Zap, MessageSquare, Phone, Mail, Instagram } from 'lucide-react';

export default function ManualPDF() {
  return (
    <div className="bg-white text-gray-900 min-h-screen p-8 md:p-16 font-sans max-w-4xl mx-auto shadow-2xl my-10 print:my-0 print:shadow-none print:p-0">
      {/* Header */}
      <div className="flex justify-between items-start border-b-4 border-orange-500 pb-8 mb-10">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter text-gray-900 mb-2">
            Manual do Proprietário
          </h1>
          <p className="text-orange-500 font-bold text-xl tracking-widest uppercase">
            Flame AI Chatbot
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 justify-end mb-2">
            <span className="font-bold text-gray-800">CodeFlame Intelligence</span>
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white">
              <Zap size={18} fill="currentColor" />
            </div>
          </div>
          <p className="text-sm text-gray-500">Versão 1.0.0 | 2026</p>
        </div>
      </div>

      {/* Intro */}
      <section className="mb-12">
        <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-orange-500 italic text-gray-700 leading-relaxed">
          "Parabéns pela aquisição do Flame AI. Você acaba de adquirir um motor de conversão de elite, projetado para transformar visitantes em clientes reais através de inteligência artificial e design persuasivo."
        </div>
      </section>

      {/* Section 1 */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white">
            <Code2 size={20} />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-tight">1. Instalação e Dependências</h2>
        </div>
        <p className="mb-4 text-gray-600">O Flame AI é um componente React moderno. Antes de começar, instale as bibliotecas necessárias no seu projeto:</p>
        <div className="bg-gray-900 text-orange-400 p-5 rounded-xl font-mono text-sm mb-6 shadow-inner">
          npm install lucide-react motion
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-100 p-4 rounded-xl bg-gray-50/50">
            <span className="font-bold block mb-1">lucide-react</span>
            <span className="text-sm text-gray-500">Biblioteca de ícones premium utilizada em toda a interface.</span>
          </div>
          <div className="border border-gray-100 p-4 rounded-xl bg-gray-50/50">
            <span className="font-bold block mb-1">motion</span>
            <span className="text-sm text-gray-500">Motor de animações ultra-fluído para transições suaves.</span>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white">
            <Palette size={20} />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-tight">2. Customização Visual</h2>
        </div>
        <p className="mb-6 text-gray-600">Toda a identidade do bot é controlada pelo objeto <code className="bg-gray-100 px-2 py-1 rounded text-orange-600 font-bold">BOT_CONFIG</code> no topo do arquivo.</p>
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="py-3 font-bold text-gray-400 uppercase text-xs">Propriedade</th>
              <th className="py-3 font-bold text-gray-400 uppercase text-xs">O que faz</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="py-4 font-mono text-sm text-orange-600">whatsappNumber</td>
              <td className="py-4 text-gray-700">Número com DDD que receberá os leads.</td>
            </tr>
            <tr>
              <td className="py-4 font-mono text-sm text-orange-600">colors.azure</td>
              <td className="py-4 text-gray-700">Cor do cabeçalho e botão flutuante.</td>
            </tr>
            <tr>
              <td className="py-4 font-mono text-sm text-orange-600">colors.orange</td>
              <td className="py-4 text-gray-700">Cor de destaque para mensagens e botões.</td>
            </tr>
            <tr>
              <td className="py-4 font-mono text-sm text-orange-600">logoUrl</td>
              <td className="py-4 text-gray-700">Caminho para a logo da empresa.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3 */}
      <section className="mb-12 page-break-before">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white">
            <ShieldCheck size={20} />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-tight">3. Segurança e Performance</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 border border-gray-100 rounded-2xl">
            <Zap className="text-orange-500 mb-3" size={24} />
            <h3 className="font-bold mb-2">Rate Limiting</h3>
            <p className="text-xs text-gray-500">Bloqueia spam e mensagens automáticas de robôs maliciosos.</p>
          </div>
          <div className="p-5 border border-gray-100 rounded-2xl">
            <CheckCircle2 className="text-orange-500 mb-3" size={24} />
            <h3 className="font-bold mb-2">Sanitização</h3>
            <p className="text-xs text-gray-500">Limpa entradas de texto para evitar injeção de código.</p>
          </div>
          <div className="p-5 border border-gray-100 rounded-2xl">
            <Bot className="text-orange-500 mb-3" size={24} />
            <h3 className="font-bold mb-2">Anti-Cópia</h3>
            <p className="text-xs text-gray-500">Dificulta a cópia da sua estratégia de vendas e copy.</p>
          </div>
        </div>
      </section>

      {/* Footer Manual */}
      <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
            <Zap size={24} fill="currentColor" />
          </div>
          <div>
            <p className="font-black uppercase text-sm tracking-tighter">CodeFlame</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Intelligence</p>
          </div>
        </div>
        <div className="flex gap-6 text-gray-400">
          <a href="https://instagram.com/codeflamepro" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">
            <Instagram size={18} />
          </a>
          <a href="mailto:studiocodeflame@gmail.com" className="hover:text-orange-500 transition-colors">
            <Mail size={18} />
          </a>
          <a href="tel:+5585994448513" className="hover:text-orange-500 transition-colors">
            <Phone size={18} />
          </a>
        </div>
      </div>

      <div className="mt-8 text-center text-[10px] text-gray-300 uppercase tracking-[0.5em] print:hidden">
        Pressione Ctrl + P para salvar como PDF
      </div>
    </div>
  );
}
