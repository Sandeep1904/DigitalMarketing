import { Check, Users, Award, Shield } from 'lucide-react';

const stats = [
  { value: '3–10 days', label: 'Guaranteed website delivery', icon: Check },
  { value: '0', label: 'Hidden charges ever', icon: Shield },
  { value: 'Bhopal + Indore', label: 'Local support, face-to-face', icon: Users },
  { value: 'Anything', label: 'Custom-built, no template limits', icon: Award },
];

export function TrustBar() {
  return (
    <div className="border-y border-border/50 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.value} className="flex flex-col items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-xl font-display font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
