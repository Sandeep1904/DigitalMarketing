import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Tint, tintAt, tintStyles } from '@/lib/theme';
import { site, whatsappLink } from '@/lib/site';
import { cn } from '@/lib/utils';

const projects: {
  title: string;
  category: string;
  desc: string;
  image: string;
  url: string;
  tags: string[];
  tint: Tint;
}[] = [
  {
    title: 'Playnent',
    category: 'Sports and academy platform',
    desc: 'Sports marketplace and academy management software for India. Players find coaching, camps and pay and play slots, while academies run batches, fees, bookings and GST invoices from one dashboard.',
    image: '/portfolio/playnent.jpg',
    url: site.portfolio.playnent,
    tags: ['Marketplace', 'Academy software', 'Bookings'],
    tint: tintAt(0),
  },
  {
    title: 'Property Search Bhopal',
    category: 'Property marketplace',
    desc: 'Property marketplace and broker office for Bhopal. Residential, commercial, industrial and agriculture listings with locality search, visit booking and a broker lead pipeline.',
    image: '/portfolio/property-search-bhopal.jpg',
    url: site.portfolio.propertySearch,
    tags: ['Marketplace', 'Real estate', 'Broker dashboard'],
    tint: tintAt(1),
  },
  {
    title: 'Ease of Catering',
    category: 'Catering platform',
    desc: 'Catering management platform for events, banquet halls, menus, vendors, accounts and stock. Catering teams run enquiries, confirmations, reporting and follow-ups from one dashboard.',
    image: '/portfolio/ease-of-catering.jpg',
    url: site.portfolio.easeOfCatering,
    tags: ['Platform', 'Operations', 'Dashboard'],
    tint: tintAt(2),
  },
  {
    title: 'PurpleKicks',
    category: 'Personal brand',
    desc: 'Personal website for Sandeep Hugar, AI solutions and deployment strategist. Clear services, method, experience and a direct contact flow.',
    image: '/portfolio/purplekicks.jpg',
    url: site.portfolio.purplekicks,
    tags: ['Portfolio', 'Consulting', 'Responsive'],
    tint: tintAt(0),
  },
  {
    title: 'Manas Catering',
    category: 'Food and events',
    desc: 'Catering website for weddings, corporate events and parties in Bhopal. Services, menu, gallery, FAQs and quick quote requests on WhatsApp.',
    image: '/portfolio/manas-catering.jpg',
    url: site.portfolio.manas,
    tags: ['Local business', 'Menu and gallery', 'WhatsApp enquiries'],
    tint: tintAt(1),
  },
  {
    title: 'Accounting Solutions',
    category: 'Tax and accounting',
    desc: 'ITR, GST, TDS and bookkeeping services by Yallappa Hugar in Bhopal. Service details, indicative fees, process and an enquiry form in one clear layout.',
    image: '/portfolio/accounting-solutions.jpg',
    url: site.portfolio.accounting,
    tags: ['Services', 'Fee guide', 'Enquiry form'],
    tint: tintAt(2),
  },
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="section-pad bg-gradient-to-b from-blue-50/60 via-slate-50/70 to-white"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Our work"
          title="Websites, marketplaces and apps we have built"
          subtitle="Live projects you can open and explore right now. Every one is custom-coded, mobile-first and built for a real business need."
          tint="indigo"
        />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const t = tintStyles[project.tint];
            return (
              <article
                key={project.title}
                className={cn(
                  'surface flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/10',
                  t.card,
                  t.border
                )}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'group relative block aspect-[3/2] overflow-hidden border-b bg-slate-100',
                    t.divider
                  )}
                  aria-label={`Open ${project.title} live website`}
                >
                  <img
                    src={project.image}
                    alt={`Homepage preview of ${project.title}`}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </a>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="chip w-fit border border-blue-100 bg-blue-50 px-3 py-1 text-xs text-blue-700">
                    {project.category}
                  </span>
                  <h3
                    className={cn(
                      'mt-3 text-xl font-extrabold md:text-2xl',
                      t.title
                    )}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-2 flex-1 text-[15px] font-bold leading-relaxed',
                      t.body
                    )}
                  >
                    {project.desc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={cn(
                          'rounded-lg px-2.5 py-1 text-xs font-extrabold',
                          t.chip
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary mt-6 w-full py-3 text-sm"
                  >
                    Visit live site <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <article className="surface surface-indigo relative mt-8 overflow-hidden p-7 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-lime-300/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
          />

          <div className="relative max-w-2xl">
            <span className="chip bg-lime-300 px-3 py-1 text-xs text-ink">
              Your business next
            </span>
            <h3 className="mt-4 text-2xl font-extrabold leading-tight text-white md:text-3xl">
              Your business could be the next one here
            </h3>
            <p className="mt-3 text-[15px] font-bold leading-relaxed text-blue-50">
              We have built websites, marketplaces and full business apps for
              caterers, property firms, sports academies, accounting firms and
              consultants. Tell us about your business and we will plan a
              product that fits your customers and your budget.
            </p>
            <ul className="mt-5 space-y-2 text-sm font-bold text-lime-200">
              <li>Custom design for your category of business</li>
              <li>Mobile-first pages that load fast</li>
              <li>Direct WhatsApp and call buttons for enquiries</li>
            </ul>
          </div>

          <div className="relative mt-7 grid gap-3 md:mt-0 md:w-72 md:shrink-0">
            <Link href="#contact" className="btn btn-white w-full py-3 text-sm">
              Get online
            </Link>
            <a
              href={whatsappLink(
                'Hi, I saw your work and want to discuss a website for my business.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary w-full py-3 text-sm"
            >
              Talk to us on WhatsApp
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
