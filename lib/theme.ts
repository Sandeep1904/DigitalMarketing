export type Tint = 'indigo' | 'amber' | 'mint';

type TintStyle = {
  card: string;
  border: string;
  title: string;
  body: string;
  muted: string;
  divider: string;
  icon: string;
  accent: string;
  value: string;
  chip: string;
  badge: string;
  chipWrap: string;
  rowHover: string;
};

/**
 * Three container styles:
 * - indigo  = primary (vibrant royal blue gradient)
 * - amber   = secondary (deep ink navy gradient with warm gold accent)
 * - mint    = none (crisp white with violet accent)
 */
export const tintStyles: Record<Tint, TintStyle> = {
  indigo: {
    card: 'bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700',
    border: 'border-blue-700/40',
    title: 'text-white',
    body: 'text-blue-50',
    muted: 'text-blue-200',
    divider: 'border-white/20',
    icon: 'bg-white text-blue-700',
    accent: 'text-amber-300',
    value: 'text-white',
    chip: 'bg-white/15 text-white ring-1 ring-inset ring-white/25',
    badge: 'bg-white text-blue-700',
    chipWrap: 'bg-blue-600 text-white shadow-sm shadow-blue-600/25',
    rowHover: 'hover:bg-white/10',
  },
  amber: {
    card: 'bg-gradient-to-br from-slate-950 via-ink to-indigo-950',
    border: 'border-slate-800',
    title: 'text-white',
    body: 'text-slate-200',
    muted: 'text-slate-400',
    divider: 'border-white/15',
    icon: 'bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950',
    accent: 'text-amber-300',
    value:
      'bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent',
    chip: 'bg-white/10 text-white ring-1 ring-inset ring-white/15',
    badge: 'bg-amber-400 text-slate-950',
    chipWrap: 'bg-gradient-to-r from-slate-900 to-indigo-950 text-white shadow-sm',
    rowHover: 'hover:bg-white/10',
  },
  mint: {
    card: 'bg-white',
    border: 'border-slate-200',
    title: 'text-ink',
    body: 'text-slate-700',
    muted: 'text-slate-500',
    divider: 'border-slate-200',
    icon: 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white',
    accent: 'text-violet-700',
    value: 'text-ink',
    chip: 'bg-violet-50 text-violet-800 border border-violet-200',
    badge: 'bg-violet-600 text-white',
    chipWrap: 'bg-white text-violet-700 border border-violet-300',
    rowHover: 'hover:bg-slate-50',
  },
};

export const tintOrder: Tint[] = ['indigo', 'amber', 'mint'];

export const tintAt = (index: number): Tint => tintOrder[index % tintOrder.length];
