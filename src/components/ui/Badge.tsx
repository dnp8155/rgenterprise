import React from 'react';

type BadgeVariant =
  | 'default'
  | 'slate'
  | 'blue'
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'purple'
  | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-slate-100 text-slate-700 border-slate-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  purple: 'bg-purple-50 text-purple-700 border-purple-200',
  outline: 'bg-white text-slate-600 border-slate-200',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-slate-500',
  slate: 'bg-slate-500',
  blue: 'bg-blue-500',
  indigo: 'bg-indigo-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  purple: 'bg-purple-500',
  outline: 'bg-slate-400',
};

export function Badge({ children, variant = 'default', className = '', dot = false }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${variantClasses[variant]} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
}

export function statusVariant(status: string): BadgeVariant {
  const s = status.toLowerCase();
  if (
    ['active', 'completed', 'approved', 'converted', 'rented', 'sold', 'available', 'occupied', 'resolved'].includes(s)
  ) {
    return 'emerald';
  }
  if (['in progress', 'under review', 'design review', 'client review', 'scheduled', 'qualified', 'negotiation', 'viewing scheduled'].includes(s)) {
    return 'blue';
  }
  if (['new', 'planning', 'submitted', 'assigned', 'contacted', 'for sale', 'for rent'].includes(s)) {
    return 'indigo';
  }
  if (['on hold', 'waiting for parts', 'under offer', 'pending', 'pending setup', 'draft', 'busy'].includes(s)) {
    return 'amber';
  }
  if (['urgent', 'high', 'cancelled', 'inactive', 'closed', 'not connected'].includes(s)) {
    return 'rose';
  }
  return 'slate';
}

export function businessVariant(business: string): BadgeVariant {
  if (business.includes('Arcadia')) return 'indigo';
  if (business.includes('CAVR')) return 'amber';
  if (business.includes('Real Estate')) return 'emerald';
  return 'slate';
}
