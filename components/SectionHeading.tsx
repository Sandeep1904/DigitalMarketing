import { Tint } from '@/lib/theme';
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
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      <span className="chip bg-lime-300 text-ink shadow-sm shadow-lime-500/30">
        {eyebrow}
      </span>
      <h2 className="section-title mt-4">{title}</h2>
      {subtitle ? <p className="section-sub mt-4">{subtitle}</p> : null}
    </div>
  );
}
