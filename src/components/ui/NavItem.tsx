import React from 'react';
import { ChevronDown } from 'lucide-react';

export function NavItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 cursor-pointer group">
      <span className="text-[13px] font-black group-hover:text-orange-500 transition-all uppercase tracking-[0.15em] text-white/90">{label}</span>
      <ChevronDown size={14} className="text-white/30 group-hover:text-orange-500 transition-all group-hover:rotate-180 duration-300" />
    </div>
  );
}
