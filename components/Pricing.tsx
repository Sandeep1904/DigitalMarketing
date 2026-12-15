import Link from 'next/link';
import { Check, MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Tint, tintAt, tintStyles } from '@/lib/theme';
import { site, whatsappLink } from '@/lib/site';
import { cn } from '@/lib/utils';

const packages: {
  name: string;
  price: string;
  duration: string;
  description: string;
  pages: string;
  delivery: string;
  support: string;
  features: string[];
  button: string;
  popular?: boolean;
  tint: Tint;
}[] = [
  {
    name: 'Starter',
    price: '₹9,999',
    duration: 'one-time',
    description:
      'Perfect for small businesses and individuals who need an online presence fast.',
    pages: 'Up to 5 pages',
    delivery: '3 days',
    support: '1 month free support',
    features: [
      'Mobile-first responsive design',
      'Contact form integration',
      'Google Maps location',
      'WhatsApp integration',
      'Basic SEO setup',
      'SSL certificate setup',
      'Domain guidance (.in or .com)',
    ],
    button: 'Choose Starter',
    tint: tintAt(0),
  },
  {
    name: 'Growth',
    price: '₹19,999',
    duration: 'one-time',
    description:
      'Ideal for growing businesses that want a professional, fully customised website.',
    pages: 'Up to 10 pages',
    delivery: '7 days',
    support: '3 months free support',
    features: [
      'Everything in Starter, plus:',
      'Custom design with no templates',
      'Photo gallery and portfolio',
      'Enquiry and booking forms',
      'Social media integration',
      'Blog section',
      'Advanced SEO setup',
    ],
    button: 'Choose Growth',
    popular: true,
    tint: tintAt(1),
  },
  {
    name: 'Scale',
    price: '₹39,999',
    duration: 'one-time',
    description:
      'For established businesses that need more pages, a CMS and e-commerce capability.',
    pages: 'Up to 20 pages + CMS',
    delivery: '10 days',
    support: '6 months free support',
    features: [
      'Everything in Growth, plus:',
      'Content management system (CMS)',
      'E-commerce store setup',
      'Payment gateway integration',
      'Customer login and dashboard',
      'Priority support',
      'Full source code handover',
    ],
    button: 'Choose Scale',
    tint: tintAt(2),
  },
  {
    name: 'Custom',
    price: 'On request',
    duration: 'custom quote',
    description:
      'Portals, booking systems, dashboards or anything else you need, fully custom coded.',
    pages: 'Unlimited',
    delivery: '2-4 weeks',
    support: 'Custom support plan',
    features: [
      'Fully custom functionality',
      'Next.js and Node.js stack',
      'API integrations',
      'User roles and permissions',
      'Admin dashboard',
      'Dedicated project manager',
      'Lifetime code ownership',
    ],
    button: 'Get custom quote',
    tint: tintAt(0),
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-pad bg-slate-50/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title="Transparent pricing, no surprises"
          subtitle="One-time payment with no monthly lock-in. Domain and hosting are billed separately at actual cost, and GST applies extra."
          tint="amber"
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg) => {
            const t = tintStyles[pkg.tint];
            const isPopular = Boolean(pkg.popular);
            return (
              <article
                key={pkg.name}
                className={cn(
                  'surface relative flex flex-col p-7',
                  t.card,
                  t.border,
                  isPopular &&
                    'border-blue-500 ring-4 ring-blue-500/20 shadow-xl shadow-blue-600/10'
                )}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1 text-xs font-extrabold text-white shadow-md">
                    Most popular
                  </span>
                )}

                <h3 className={cn('text-lg font-extrabold', t.accent)}>
                  {pkg.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-3xl font-extrabold tracking-tight text-ink">
                    {pkg.price}
                  </span>
                  <span className="text-sm font-bold text-slate-600">
                    {pkg.duration}
                  </span>
                </div>

                <p className="mt-3 text-sm font-bold leading-relaxed text-slate-700">
                  {pkg.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-ink/10 pt-6">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm font-bold leading-relaxed text-slate-800"
                    >
                      <span
                        className={cn(
                          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                          t.badge
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 space-y-2 border-t border-ink/10 pt-5 text-sm font-bold">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-600">Pages</dt>
                    <dd className="text-right text-ink">{pkg.pages}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-600">Delivery</dt>
                    <dd className="text-right text-ink">{pkg.delivery}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-600">Support</dt>
                    <dd className="text-right text-ink">{pkg.support}</dd>
                  </div>
                </dl>

                <a
                  href={whatsappLink(
                    `Hi, I am interested in the ${pkg.name} package (${pkg.price}) for my business. Please share the details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'btn mt-7 w-full',
                    isPopular ? 'btn-primary' : 'btn-secondary'
                  )}
                >
                  <MessageCircle className="h-5 w-5" />
                  {pkg.button}
                </a>
              </article>
            );
          })}
        </div>

        <div className="surface surface-indigo mx-auto mt-10 max-w-4xl p-6 text-center md:p-7">
          <p className="text-sm font-bold leading-relaxed text-slate-800 md:text-base">
            All prices are in Indian Rupees and exclusive of applicable GST.
            Domain registration, hosting, premium images, fonts, plugins and
            payment gateway charges are billed separately at actual cost.
            Scope, timeline and final price are confirmed in writing before
            work starts. Please read our{' '}
            <Link href="/terms" className="link-inline">
              terms of service
            </Link>{' '}
            for full details.
          </p>
          <p className="mt-3 text-sm font-bold text-slate-700 md:text-base">
            Need something not listed?{' '}
            <a
              href={whatsappLink(
                'Hi, I have a custom website requirement. Please share a quote.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="link-inline"
            >
              WhatsApp us on {site.phoneDisplay}
            </a>{' '}
            and we will prepare a custom quote.
          </p>
        </div>
      </div>
    </section>
  );
}
