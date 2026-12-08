import { Rocket, FileText, Palette, Code2, CheckCircle, Users } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Free Consultation',
    icon: Users,
    desc:
      'We understand your business, customers, and goals — over a call, WhatsApp chat, or in person if you are in Bhopal or Indore.',
  },
  {
    step: '02',
    title: 'Custom Design',
    icon: Palette,
    desc:
      'No templates. We design a layout that matches your brand, shows your work, and makes it easy for customers to contact you.',
  },
  {
    step: '03',
    title: 'Development',
    icon: Code2,
    desc:
      'We build your website on Next.js — fast, secure, mobile-first. You can watch progress on a live staging link.',
  },
  {
    step: '04',
    title: 'Review & Launch',
    icon: CheckCircle,
    desc:
      'You test everything on mobile and desktop. Once you approve, we go live with your domain, SSL, and Google setup.',
  },
  {
    step: '05',
    title: 'Handover & Support',
    icon: Rocket,
    desc:
      'Full source code and Figma files are yours. We stay available for updates, fixes, and support per your SLA.',
  },
];

export function Process() {
  return (
    <section id="process" className="pt-20 pb-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
            How we build your website
          </h2>
          <p className="mt-4 text-muted-foreground">
            A simple, transparent process — you always know where your project stands.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.step}
              className="flex flex-col items-center gap-4 text-center group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-primary/5 text-primary font-bold shadow-lg shadow-primary/20">
                {step.step}
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm border border-border">
                <step.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
