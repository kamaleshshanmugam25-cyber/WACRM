import React from 'react';
import { Sparkles, Terminal } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SimulatedBadgeProps {
  type?: 'whatsapp' | 'ai' | 'general';
  className?: string;
  subtle?: boolean;
}

export const SimulatedBadge: React.FC<SimulatedBadgeProps> = ({
  type = 'general',
  className,
  subtle = false,
}) => {
  const configs = {
    whatsapp: {
      label: 'Simulated WhatsApp Sandbox',
      desc: 'Local test mode — messages logged in session without Meta API token',
      icon: Terminal,
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    ai: {
      label: 'Simulated AI Provider (Mock)',
      desc: 'Demo responses generated locally — Gemini API key not configured yet',
      icon: Sparkles,
      bg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    },
    general: {
      label: 'Local Dev Demo Data',
      desc: 'Phase 1 static/interactive mock state',
      icon: Terminal,
      bg: 'bg-amber-50 text-amber-800 border-amber-200',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  if (subtle) {
    return (
      <span
        title={config.desc}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium border cursor-help select-none',
          config.bg,
          className
        )}
      >
        <Icon className="h-3 w-3 shrink-0" />
        <span>{config.label}</span>
      </span>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium shadow-2xs',
        config.bg,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="font-semibold">{config.label}:</span>
      <span className="opacity-90">{config.desc}</span>
    </div>
  );
};
