import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-5 text-xl text-black/80 font-bold">
      <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/30">
        <CheckCircle2 size={18} className="text-orange-500" />
      </div>
      {text}
    </li>
  );
}
