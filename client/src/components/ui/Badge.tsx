import React from 'react';

type BadgeTone = 'emerald' | 'amber' | 'teal' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  emerald: 'bg-eco-forest-soft text-eco-forest-dark border-eco-forest/15',
  amber: 'bg-eco-amber-soft text-amber-900 border-amber-500/20',
  teal: 'bg-eco-teal-soft text-eco-teal border-eco-teal/20',
  neutral: 'bg-eco-muted text-eco-ink-muted border-eco-border',
};

export function Badge({ children, tone = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
