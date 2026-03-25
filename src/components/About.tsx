import React from 'react';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';
import { FeatureItem } from './ui/FeatureItem';

export default function About() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h2 className="text-4xl md:text-7xl font-display font-black leading-[0.9] mb-8 md:mb-10 uppercase tracking-tight text-[#1a262f]">
              O PESADELO <br />
              <span className="text-orange-500">DA SUA CONCORRÊNCIA.</span>
            </h2>
            <p className="text-lg md:text-xl text-black/60 mb-10 md:mb-12 leading-relaxed">
              Não somos apenas uma agência. Somos o seu braço tecnológico de elite. 
              Combinamos design de classe mundial com automações de IA que trabalham enquanto você dorme.
            </p>
            <ul className="space-y-4 md:space-y-6 mb-12 lg:mb-0 inline-block text-left">
              <FeatureItem text="Aceleração de leads urgentes" />
              <FeatureItem text="Educação estratégica de curiosos" />
              <FeatureItem text="Orientação ativa de usuários perdidos" />
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-orange-500/10 blur-3xl rounded-full" />
            <div className="relative bg-white p-8 md:p-12 rounded-[32px] md:rounded-[48px] border border-black/5 shadow-2xl">
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <Zap className="text-white" size={20} />
                </div>
                <span className="text-3xl md:text-4xl font-black text-orange-500">+300%</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#1a262f]">Aumento na Conversão</h3>
              <p className="text-black/60 italic leading-relaxed text-base md:text-lg">
                "O Flame AI transformou a gestão da minha clínica. Agora, meus pacientes são educados antes mesmo da primeira consulta, e minha agenda está sempre otimizada com pacientes de alto valor."
              </p>
              <div className="mt-6 md:mt-8 flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-full" />
                <div className="text-left">
                  <p className="font-bold text-[#1a262f] text-sm md:text-base">Rachael Porfirio</p>
                  <p className="text-[10px] md:text-sm text-black/40">Médica e Empreendedora</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
