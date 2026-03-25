import React from 'react';
import { Zap, Target, TrendingUp } from 'lucide-react';
import { ServiceCard } from './ui/ServiceCard';

export default function Services() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6 bg-[#f7f7f7] relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 -mt-24 md:-mt-56 relative z-30">
          <ServiceCard 
            icon={<Zap />}
            title="COMPORTAMENTO ELITE"
            description="Nossa IA não apenas responde. Ela analisa o tom de voz e o nível de urgência do lead para agir com precisão cirúrgica."
          />
          <ServiceCard 
            icon={<Target />}
            title="QUALIFICAÇÃO ATIVA"
            description="Filtre curiosos e foque apenas em quem tem potencial real de compra. Economize o tempo da sua equipe de vendas."
          />
          <ServiceCard 
            icon={<TrendingUp />}
            title="CONVERSÃO 24/7"
            description="Enquanto sua concorrência dorme, o Flame AI educa seus leads e prepara o terreno para o fechamento imediato."
          />
        </div>
      </div>
    </section>
  );
}
