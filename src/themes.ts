import { Theme } from './types';

export const THEMES: Theme[] = [
  { 
    id: 'frosted-glass', 
    name: 'Frosted Glass', 
    background: 'bg-[#020617]', 
    text: 'text-white', 
    glow: 'drop-shadow-2xl',
    panelBg: 'bg-black/40 border-white/10'
  },
  { 
    id: 'minimal-dark', 
    name: 'Minimal Dark', 
    background: 'bg-zinc-950', 
    text: 'text-zinc-100', 
    glow: null,
    panelBg: 'bg-zinc-900/80 border-zinc-800'
  },
  { 
    id: 'minimal-light', 
    name: 'Minimal Light', 
    background: 'bg-zinc-100', 
    text: 'text-zinc-900', 
    glow: null,
    panelBg: 'bg-white/80 border-zinc-200'
  },
  { 
    id: 'neon-green', 
    name: 'Neon Terminal', 
    background: 'bg-black', 
    text: 'text-green-500', 
    glow: 'drop-shadow-[0_0_20px_rgba(34,197,94,0.6)]',
    panelBg: 'bg-zinc-900/80 border-green-900/50'
  },
  { 
    id: 'cyberpunk', 
    name: 'Cyberpunk', 
    background: 'bg-slate-950', 
    text: 'text-fuchsia-400', 
    glow: 'drop-shadow-[0_0_25px_rgba(217,70,239,0.7)]',
    panelBg: 'bg-slate-900/80 border-fuchsia-900/50'
  },
  { 
    id: 'amber', 
    name: 'Amber Display', 
    background: 'bg-[#1a110a]', 
    text: 'text-amber-500', 
    glow: 'drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]',
    panelBg: 'bg-[#2a1b10]/80 border-amber-900/50'
  },
  { 
    id: 'abyss', 
    name: 'Ocean Abyss', 
    background: 'bg-[#0f172a]', 
    text: 'text-cyan-400', 
    glow: 'drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]',
    panelBg: 'bg-[#1e293b]/80 border-cyan-900/50'
  },
];
