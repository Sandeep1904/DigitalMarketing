import { Clock, Code2, Layers, MapPin } from 'lucide-react';
import { Tint, tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

const stats: {
  value: string;
  label: string;
  tint: Tint;
  icon: typeof Clock;
  featured?: boolean;
}[] = [
  {
    value: '3-10 days',
    label: 'To go live, after we start',
    tint: 'indigo',
    icon: Clock,
    featured: true,
  },
  {
    value: 'Monthly support',
    label: 'Plans from ₹2,000 per month',
    tint: 'amber',
    icon: Code2,
  },
  {
    value: 'All business categories',
    label: 'Custom-built, never templated',
    tint: 'mint',
    icon: Layers,
  },
  {
    value: 'Local support in MP',
    label: 'Based in Bhopal, serving in MP',
    tint: 'indigo',
    icon: MapPin,
  },
];

export function TrustBar() {
  return (
    <section aria-label="Studio highlights" className="bg-white pb-4 pt-2 md:pb-8">
      <div className="container-page">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const t = tintStyles[stat.tint];
            const Icon = stat.icon;
            const featured = Boolean(stat.featured);
            return (
              <div
                key={stat.value}
                className={cn(
                  'surface p-6',
                  featured
                    ? 'border-blue-700/20 bg-blue-600 text-white shadow-blue-600/20'
                    : cn(t.card, t.border)
                )}
              >
                <span
                  className={cn(
                    'mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl',
                    featured
                      ? 'bg-lime-300 text-ink'
                      : 'bg-blue-600 text-white'
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div
                  className={cn(
                    'text-2xl font-extrabold leading-tight tracking-tight md:text-[26px]',
                    featured ? 'text-lime-300' : t.value
                  )}
                >
                  {stat.value}
                </div>
                <p
                  className={cn(
                    'mt-2 text-sm font-bold leading-relaxed md:text-base',
                    featured ? 'text-blue-50' : t.body
                  )}
                >
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
