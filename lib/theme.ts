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

export const tintStyles: Record<Tint, TintStyle> = {
  indigo: {
    card: 'bg-indigo-50',
    border: 'border-indigo-200',
    icon: 'bg-indigo-600 text-white',
    accent: 'text-indigo-700',
    chip: 'bg-white/80 text-indigo-800',
    badge: 'bg-indigo-600 text-white',
    chipWrap: 'bg-indigo-50 text-indigo-800 border border-indigo-200',
  },
  amber: {
    card: 'bg-cream',
    border: 'border-amber-200',
    icon: 'bg-amber-600 text-white',
    accent: 'text-amber-800',
    chip: 'bg-white/80 text-amber-900',
    badge: 'bg-amber-600 text-white',
    chipWrap: 'bg-cream text-amber-900 border border-amber-200',
  },
  mint: {
    card: 'bg-mint',
    border: 'border-emerald-200',
    icon: 'bg-emerald-700 text-white',
    accent: 'text-emerald-800',
    chip: 'bg-white/80 text-emerald-900',
    badge: 'bg-emerald-700 text-white',
    chipWrap: 'bg-mint text-emerald-900 border border-emerald-200',
  },
};

export const tintOrder: Tint[] = ['indigo', 'amber', 'mint'];

export const tintAt = (index: number): Tint => tintOrder[index % tintOrder.length];
