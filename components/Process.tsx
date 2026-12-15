import {
  Rocket,
  Palette,
  Code2,
  CheckCircle,
  Users,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Tint, tintAt, tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

const steps: {
  step: string;
  title: string;
  icon: typeof Users;
  desc: string;
  tint: Tint;
}[] = [
  {
    step: '01',
    title: 'Free consultation',
    icon: Users,
    desc: 'We understand your business, customers and goals over a call, WhatsApp chat or an in-person meeting if you are in Bhopal.',
    tint: tintAt(0),
  },
  {
    step: '02',
    title: 'Custom design',
    icon: Palette,
    desc: 'No templates. We plan a layout that matches your brand, shows your work and makes it easy for customers to contact you.',
    tint: tintAt(1),
  },
  {
    step: '03',
    title: 'Development',
    icon: Code2,
    desc: 'We build your website with Next.js for speed, security and a mobile-first experience. You can follow progress on a live staging link.',
    tint: tintAt(2),
  },
  {
    step: '04',
    title: 'Review and launch',
    icon: CheckCircle,
    desc: 'You test everything on mobile and desktop. Once you approve, we go live with your domain, SSL and Google setup.',
    tint: tintAt(0),
  },
  {
    step: '05',
    title: 'Launch and ongoing support',
    icon: Rocket,
    desc: 'Your website stays with us for maintenance, security updates and changes. Share updates on WhatsApp and we handle them as part of your monthly plan. If you ever leave, we make the code available to you.',
    tint: tintAt(1),
  },
];

export function Process() {
  return (
    <section id="process" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Process"
          title="How we build your website"
          subtitle="A simple, transparent process where you always know where your project stands."
          tint="mint"
        />

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const t = tintStyles[step.tint];
            const Icon = step.icon;
            return (
              <li
                key={step.step}
                className={cn(
                  'surface flex flex-col p-6',
                  t.card,
                  t.border
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-xl text-base font-extrabold',
                      t.icon
                    )}
                  >
                    {step.step}
                  </span>
                  <Icon className={cn('h-7 w-7', t.accent)} />
                </div>
                <h3
                  className={cn(
                    'mt-5 text-lg font-extrabold leading-snug',
                    t.title
                  )}
                >
                  {step.title}
                </h3>
                <p
                  className={cn(
                    'mt-2 text-sm font-bold leading-relaxed',
                    t.body
                  )}
                >
                  {step.desc}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
