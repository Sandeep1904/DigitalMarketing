import { Tint, tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tint?: Tint;
  align?: 'center' | 'left';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tint = 'indigo',
  align = 'center',
  className,
}: SectionHeadingProps) {
  const t = tintStyles[tint];
  return (
    <div
      className={cn(
        'mb-12 max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      <span className={cn('chip', t.chipWrap)}>{eyebrow}</span>
      <h2 className="section-title mt-4">{title}</h2>
      {subtitle ? <p className="section-sub mt-4">{subtitle}</p> : null}
    </div>
  );
}
