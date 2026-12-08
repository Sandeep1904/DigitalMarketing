import { Layers, ShoppingCart, Code2, Search, Smartphone, Headset } from 'lucide-react';

const services = [
  {
    title: 'Business Website',
    icon: Layers,
    desc:
      'Professional 5–10 page website for clinics, salons, consultants, and local shops. Mobile-responsive with contact forms, Google Maps, and WhatsApp integration.',
    bestFor: 'Clinics · Salons · Consultants · Local shops',
  },
  {
    title: 'E-Commerce Store',
    icon: ShoppingCart,
    desc:
      'Sell online with a complete store — product catalogue, payment gateway, order management, and shipping setup. Perfect for retailers and D2C brands.',
    bestFor: 'Retailers · Boutiques · D2C brands · Namkeen sellers',
  },
  {
    title: 'Custom Web Application',
    icon: Code2,
    desc:
      'Booking portals, CRM dashboards, property listing systems, or any custom workflow you need. Built on Next.js — not limited by any template platform.',
    bestFor: 'Real estate · Coaching · Manufacturers · Portals',
  },
  {
    title: 'Local SEO & Google Maps',
    icon: Search,
    desc:
      'Get found when customers search "best clinic in Bhopal" or "salon near me". We optimise your site for local search so you get phone calls and walk-ins.',
    bestFor: 'Local businesses · Service providers · Shops',
  },
  {
    title: 'Mobile-First Design',
    icon: Smartphone,
    desc:
      '80% of Bhopal customers search on mobile. Every website we build is fully responsive, fast-loading, and works great on 4G connections.',
    bestFor: 'All businesses · Mobile customers',
  },
  {
    title: 'Maintenance & Support',
    icon: Headset,
    desc:
      'We do not vanish after launch. Get regular updates, security patches, content changes, and quick support — with a defined SLA.',
    bestFor: 'Growing businesses · Peace of mind',
  },
];

export function Services() {
  return (
    <section id="services" className="pt-20 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
            Everything your business needs online
          </h2>
          <p className="mt-4 text-muted-foreground">
            From a simple digital visiting card to a full booking portal — we build it all
            custom, with no template restrictions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-border bg-card p-8 hover:border-primary/50 transition-all group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-6">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              <div className="flex items-center gap-1 text-xs font-medium text-primary">
                <span>Best for:</span> <span>{service.bestFor}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
