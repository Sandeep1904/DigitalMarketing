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
    price: '₹2,000',
    duration: 'per month',
    description:
      'For small businesses that need a clean website with light, occasional updates.',
    pages: 'Up to 5 pages',
    delivery: '3-5 days',
    support: 'Ongoing monthly support',
    features: [
      'Custom mobile-first website',
      'Contact form, Google Maps and WhatsApp',
      'Basic SEO and SSL setup',
      'Maintenance, security updates and backups',
      'Up to 2 small changes per month',
      'Call, WhatsApp and email support',
    ],
    button: 'Start with Starter',
    tint: tintAt(0),
  },
  {
    name: 'Growth',
    price: '₹4,999',
    duration: 'per month',
    description:
      'Ideal for growing businesses that want a professional website with regular updates.',
    pages: 'Up to 10 pages',
    delivery: '5-7 days',
    support: 'Ongoing monthly support',
    features: [
      'Everything in Starter, plus:',
      'Custom design with no templates',
      'Photo gallery and portfolio',
      'Enquiry and booking forms',
      'Blog section and social media integration',
      'Advanced SEO setup',
      'Up to 5 changes per month',
    ],
    button: 'Choose Growth',
    popular: true,
    tint: tintAt(1),
  },
  {
    name: 'Scale',
    price: '₹9,999',
    duration: 'per month',
    description:
      'For established businesses that need e-commerce, a CMS and more frequent changes.',
    pages: 'Up to 20 pages + CMS',
    delivery: '7-10 days',
    support: 'Priority monthly support',
    features: [
      'Everything in Growth, plus:',
      'Content management system (CMS)',
      'E-commerce store setup',
      'Payment gateway integration',
      'Customer login and dashboard',
      'Up to 10 changes per month',
      'Monthly performance and SEO check',
    ],
    button: 'Choose Scale',
    tint: tintAt(2),
  },
  {
    name: 'Custom',
    price: 'From ₹14,999',
    duration: 'per month',
    description:
      'Portals, booking systems, dashboards or anything custom, built and maintained by us every month.',
    pages: 'Unlimited',
    delivery: '2-4 weeks',
    support: 'Dedicated monthly support',
    features: [
      'Fully custom functionality',
      'Next.js and Node.js stack',
      'API integrations',
      'User roles and permissions',
      'Admin dashboard',
      'Dedicated project manager',
      'Ongoing development and updates',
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
          title="Simple monthly pricing, no one-time fee"
          subtitle="One monthly fee covers your website, ongoing changes, maintenance and support for as long as you stay with us. Domain and hosting are billed separately at actual cost, and GST applies extra."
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
                  <span
                    className={cn(
                      'text-3xl font-extrabold tracking-tight',
                      t.title
                    )}
                  >
                    {pkg.price}
                  </span>
                  <span className={cn('text-sm font-bold', t.muted)}>
                    {pkg.duration}
                  </span>
                </div>

                <p
                  className={cn(
                    'mt-3 text-sm font-bold leading-relaxed',
                    t.body
                  )}
                >
                  {pkg.description}
                </p>

                <ul
                  className={cn(
                    'mt-6 flex-1 space-y-3 border-t pt-6',
                    t.divider
                  )}
                >
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={cn(
                        'flex items-start gap-2.5 text-sm font-bold leading-relaxed',
                        t.body
                      )}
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

                <dl
                  className={cn(
                    'mt-6 space-y-2 border-t pt-5 text-sm font-bold',
                    t.divider
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <dt className={t.muted}>Pages</dt>
                    <dd className={cn('text-right', t.title)}>{pkg.pages}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className={t.muted}>Go live</dt>
                    <dd className={cn('text-right', t.title)}>
                      {pkg.delivery}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className={t.muted}>Plan</dt>
                    <dd className={cn('text-right', t.title)}>{pkg.support}</dd>
                  </div>
                </dl>

                <a
                  href={whatsappLink(
                    `Hi, I am interested in the ${pkg.name} monthly plan (${pkg.price} per month) for my business. Please share the details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'btn mt-7 w-full text-[15px]',
                    pkg.tint === 'mint' ? 'btn-secondary' : 'btn-white'
                  )}
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  {pkg.button}
                </a>
              </article>
            );
          })}
        </div>

        <div className="surface surface-indigo mx-auto mt-10 max-w-4xl p-6 text-center md:p-7">
          <p className="text-sm font-bold leading-relaxed text-blue-50 md:text-base">
            All prices are in Indian Rupees per month and exclusive of
            applicable GST. There is no one-time development fee. Domain
            registration, hosting, premium images, fonts, plugins and payment
            gateway charges are billed separately at actual cost. Scope,
            timeline and monthly price are confirmed in writing before work
            starts. We maintain the code for you and make it available if you
            decide to move out of our services. Please read our{' '}
            <Link href="/terms" className="link-light">
              terms of service
            </Link>{' '}
            for full details.
          </p>
          <p className="mt-3 text-sm font-bold text-blue-100 md:text-base">
            Not sure which plan fits?{' '}
            <a
              href={whatsappLink(
                'Hi, I am not sure which monthly plan fits my business. Please suggest one.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="link-light"
            >
              WhatsApp us on {site.phoneDisplay}
            </a>{' '}
            and we will suggest a monthly plan based on how often you need
            changes.
          </p>
        </div>
      </div>
    </section>
  );
}
