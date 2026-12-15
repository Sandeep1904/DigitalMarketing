export type Tint = 'indigo' | 'amber' | 'mint';

type TintStyle = {
  card: string;
  border: string;
  icon: string;
  accent: string;
  chip: string;
  badge: string;
  chipWrap: string;
};

/**
 * Three container styles:
 * - indigo  = primary
 * - amber   = secondary
 * - mint    = none (plain white)
 */
export const tintStyles: Record<Tint, TintStyle> = {
  indigo: {
    card: 'bg-blue-50',
    border: 'border-blue-200',
    icon: 'bg-blue-600 text-white',
    accent: 'text-blue-700',
    chip: 'bg-white/80 text-blue-800',
    badge: 'bg-blue-600 text-white',
    chipWrap: 'bg-blue-50 text-blue-800 border border-blue-200',
  },
  amber: {
    card: 'bg-slate-100',
    border: 'border-slate-300',
    icon: 'bg-slate-700 text-white',
    accent: 'text-slate-700',
    chip: 'bg-white text-slate-800 border border-slate-200',
    badge: 'bg-slate-700 text-white',
    chipWrap: 'bg-slate-100 text-slate-800 border border-slate-300',
  },
  mint: {
    card: 'bg-white',
    border: 'border-slate-200',
    icon: 'bg-slate-100 text-slate-800 border border-slate-200',
    accent: 'text-slate-900',
    chip: 'bg-slate-50 text-slate-800 border border-slate-200',
    badge: 'bg-slate-800 text-white',
    chipWrap: 'bg-white text-slate-800 border border-slate-200',
  },
};

export const tintOrder: Tint[] = ['indigo', 'amber', 'mint'];

export const tintAt = (index: number): Tint => tintOrder[index % tintOrder.length];
