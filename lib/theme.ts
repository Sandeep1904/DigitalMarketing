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
 * Primary blue with a lime accent. Cards stay clean and white with solid
 * blue or lime icon tiles; filled blue is reserved for emphasis blocks and
 * primary actions.
 */
const primary: TintStyle = {
  card: 'bg-white',
  border: 'border-slate-200',
  title: 'text-ink',
  body: 'text-slate-600',
  muted: 'text-slate-500',
  divider: 'border-slate-200',
  icon: 'bg-blue-600 text-white',
  accent: 'text-blue-700',
  value: 'text-ink',
  chip: 'bg-slate-50 text-slate-700 border border-slate-200',
  badge: 'bg-blue-600 text-white',
  chipWrap: 'bg-lime-300 text-ink shadow-sm shadow-lime-500/30',
  rowHover: 'hover:bg-slate-50',
};

export const tintStyles: Record<Tint, TintStyle> = {
  indigo: primary,
  amber: primary,
  mint: primary,
};

export const tintOrder: Tint[] = ['indigo', 'amber', 'mint'];

export const tintAt = (index: number): Tint => tintOrder[index % tintOrder.length];
