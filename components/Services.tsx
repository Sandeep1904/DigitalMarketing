import {
  Layers,
  ShoppingCart,
  Code2,
  Search,
  Smartphone,
  Headset,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Tint, tintAt, tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

const services: {
  title: string;
  icon: typeof Layers;
  desc: string;
  bestFor: string;
  tint: Tint;
}[] = [
  {
    title: 'Business website',
    icon: Layers,
    desc: 'A custom website for any category of business, from clinics and salons to shops, coaches and consultants. Mobile-first pages with contact forms, Google Maps and WhatsApp built in.',
    bestFor: 'Clinics · Salons · Shops · Consultants',
    tint: tintAt(0),
  },
  {
    title: 'E-commerce store',
    icon: ShoppingCart,
    desc: 'Sell online with a complete store: product catalogue, payment gateway, order management and shipping setup. Great for retailers, boutiques and home businesses.',
    bestFor: 'Retailers · Boutiques · D2C brands',
    tint: tintAt(1),
  },
  {
    title: 'Custom web application',
    icon: Code2,
    desc: 'Booking portals, dashboards, listing systems or any workflow your business needs. Built custom with Next.js, with no template limits.',
    bestFor: 'Real estate · Coaching · Manufacturers',
    tint: tintAt(2),
  },
  {
    title: 'Local SEO and Google Maps',
    icon: Search,
    desc: 'Get found when customers search for your service nearby. We optimise your website and Google listing so more people call you and walk in.',
    bestFor: 'Local businesses · Service providers',
    tint: tintAt(0),
  },
  {
    title: 'Mobile-first design',
    icon: Smartphone,
    desc: 'Most of your customers search on their phones. Every website we build is fast, responsive and works smoothly even on slower mobile networks.',
    bestFor: 'All businesses · Mobile customers',
    tint: tintAt(1),
  },
  {
    title: 'Maintenance and support',
    icon: Headset,
    desc: 'Every monthly plan includes maintenance, security updates, backups and a set number of customisation requests. Share quick changes on WhatsApp and we handle them fast.',
    bestFor: 'All monthly clients · Peace of mind',
    tint: tintAt(2),
  },
];

export function Services() {
  return (
    <section id="services" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Services"
          title="Everything your business needs online"
          subtitle="From a clean digital visiting card to a full booking portal, we build it all custom for every category of business, with no template restrictions."
          tint="indigo"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const t = tintStyles[service.tint];
            const Icon = service.icon;
            const limeIcon = index % 2 === 1;
            return (
              <article
                key={service.title}
                className={cn(
                  'surface flex flex-col p-7 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/10 md:p-8',
                  t.card,
                  t.border
                )}
              >
                <span
                  className={cn(
                    'mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl',
                    limeIcon
                      ? 'bg-lime-300 text-ink'
                      : 'bg-blue-600 text-white shadow-sm shadow-blue-600/25'
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className={cn('text-xl font-extrabold', t.title)}>
                  {service.title}
                </h3>
                <p
                  className={cn(
                    'mt-3 flex-1 text-[15px] font-bold leading-relaxed',
                    t.body
                  )}
                >
                  {service.desc}
                </p>
                <p className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 text-sm font-extrabold leading-snug text-slate-700">
                  <span className="text-blue-700">Best for: </span>
                  {service.bestFor}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
