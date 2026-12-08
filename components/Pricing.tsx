import { Check, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const packages = [
  {
    name: 'Starter',
    price: '₹9,999',
    duration: 'one-time',
    description: 'Perfect for small businesses and individuals who need an online presence fast.',
    pages: 'Up to 5 pages',
    delivery: '3 days',
    support: '1 month free support',
    features: [
      'Mobile-responsive design',
      'Contact form integration',
      'Google Maps location',
      'WhatsApp integration',
      'Basic SEO setup',
      'SSL certificate',
      'Domain guidance (.in / .com)',
    ],
    button: 'Choose Starter',
  },
  {
    name: 'Growth',
    price: '₹19,999',
    duration: 'one-time',
    description: 'Ideal for growing businesses that want a professional, fully customised website.',
    pages: 'Up to 10 pages',
    delivery: '7 days',
    support: '3 months free support',
    features: [
      'Everything in Starter, plus:',
      'Custom design (no templates)',
      'Photo gallery & portfolio',
      'Enquiry & booking forms',
      'Social media integration',
      'Blog section',
      'Advanced SEO setup',
    ],
    button: 'Choose Growth',
    popular: true,
  },
  {
    name: 'Scale',
    price: '₹39,999',
    duration: 'one-time',
    description: 'For established businesses that need more pages, a CMS, and e-commerce capability.',
    pages: 'Up to 20 pages + CMS',
    delivery: '10 days',
    support: '6 months free support',
    features: [
      'Everything in Growth, plus:',
      'Content Management System (CMS)',
      'E-commerce store setup',
      'Payment gateway integration',
      'Customer login / dashboard',
      'Priority support',
      'Source code handover',
    ],
    button: 'Choose Scale',
  },
  {
    name: 'Custom',
    price: 'Quote',
    duration: 'custom',
    description: 'Portals, booking systems, dashboards, or anything you can imagine — fully custom coded.',
    pages: 'Unlimited',
    delivery: '2–4 weeks',
    support: 'Custom SLA',
    features: [
      'Fully custom functionality',
      'Next.js + Node.js stack',
      'API integrations',
      'User roles & permissions',
      'Admin dashboard',
      'Dedicated project manager',
      'Lifetime code ownership',
    ],
    button: 'Get Custom Quote',
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
            Transparent pricing — no surprises
          </h2>
          <p className="mt-4 text-muted-foreground">
            One-time payment. Domain and hosting guidance included. No monthly lock-in fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg) => {
            const isPopular = pkg.name === 'Growth';
            return (
              <div
                key={pkg.name}
                className={cn(
                  'rounded-2xl border p-8 relative flex flex-col',
                  isPopular
                    ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10 scale-105 z-10'
                    : 'border-border bg-background hover:border-primary/30 transition-colors'
                )}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-tighter">
                    <span className="h-2 w-2 rounded-full bg-primary-foreground" />
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold">{pkg.name}</h3>
                <div className="mt-2 mb-6 flex items-baseline gap-1">
                  <span className="text-3xl font-display font-bold">{pkg.price}</span>
                  <span className="text-muted-foreground text-sm">{pkg.duration}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-6">{pkg.description}</p>

                <div className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-border/50">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Pages</span>
                      <span className="font-medium">{pkg.pages}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Delivery</span>
                      <span className="font-medium">{pkg.delivery}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Support</span>
                      <span className="font-medium">{pkg.support}</span>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${'+91 XXXXXXXXXX'.replace(/\+/g, '').replace(/\s/g, '')}?text=${encodeURIComponent(`Hi! I'm interested in the ${pkg.name} package (${pkg.price}) for my business. Please share details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      isPopular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25'
                        : 'border border-border bg-background text-foreground hover:bg-secondary',
                      'w-full py-3 rounded-lg font-medium text-center transition-colors inline-block'
                    )}
                  >
                    {pkg.button}
                  </a>
                  <p className="mt-3 text-xs text-muted-foreground text-center">
                    WhatsApp us to start
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Need something not listed?{' '}
            <a href="#contact" className="text-primary hover:underline font-medium">
              Tell us your requirement
            </a>
            {' '} and we'll build a custom quote.
          </p>
        </div>
      </div>
    </section>
  );
}
