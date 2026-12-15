'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { tintAt, tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

const faqs = [
  {
    q: 'How long does it take to get a website live?',
    a: 'Most websites go live in 3 to 10 days once we have your content and approvals: Starter in 3 to 5 days, Growth in 5 to 7 days and Scale in 7 to 10 days. Larger custom projects usually take 2 to 4 weeks depending on the features you need.',
  },
  {
    q: 'Do you use templates like WordPress or Shopify?',
    a: 'No. Every website is coded from scratch, so you are never limited by a template. We build, host and maintain it for you as part of your monthly plan.',
  },
  {
    q: 'What is included in the monthly price?',
    a: 'Your monthly plan covers design, development, mobile responsiveness, basic SEO, SSL setup, WhatsApp integration, maintenance, security updates, backups and the change requests included in your plan. Domain registration and annual hosting are billed separately at actual cost, usually around ₹3,000 to ₹5,000 per year, and GST applies extra.',
  },
  {
    q: 'Do I have to pay a one-time development fee?',
    a: 'No. We do not charge a one-time development fee. You pay a monthly plan that starts when we begin your project, and the same monthly amount continues for as long as you use our services.',
  },
  {
    q: 'What is a CMS?',
    a: 'A CMS (content management system) is a simple admin panel that lets you edit text, photos, prices and blog posts yourself without touching code. It is included in the Scale plan and can be added to other plans on request.',
  },
  {
    q: 'Do you work with businesses outside Bhopal?',
    a: 'Yes. We are based in Bhopal with local support in MP, and we work with clients across India online over calls, WhatsApp and email. In-person meetings are available in and around Bhopal.',
  },
  {
    q: 'Will I be able to update the website myself?',
    a: 'Yes. If your plan includes a CMS, you can edit text, photos and prices yourself after a short training session. If you prefer, just message us on WhatsApp and we will make the changes for you as part of your monthly plan.',
  },
  {
    q: 'How do payments work?',
    a: 'Our plans are monthly. The first monthly fee is payable in advance to start your project, and the same amount is billed every month from your start date. You get a proper invoice for each payment, and GST applies extra. Full details are in our terms of service.',
  },
  {
    q: 'Who owns and maintains the code?',
    a: 'We do. Your website is maintained, hosted and updated by us for as long as you are on a monthly plan, and we do not hand over the code at launch. If you decide to move out of our services, clear any outstanding invoices and we will make the code and content available to you.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. Maintenance, security updates, backups and the changes included in your plan are covered for as long as you subscribe. There is no fixed end date to support: your plan simply continues monthly until you choose to cancel with 30 days notice.',
  },
  {
    q: 'What if I need more changes in a month?',
    a: 'Just message us on WhatsApp. Small quick changes are usually done at no extra cost. If you need a large number of changes or new features, we will suggest moving to a higher plan or quote the extra work before starting.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-slate-50/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="Everything local business owners ask us before starting a project."
          tint="indigo"
        />

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            const t = tintStyles[tintAt(i)];
            return (
              <div
                key={faq.q}
                className={cn('surface overflow-hidden', t.card, t.border)}
              >
                <h3>
                  <button
                    type="button"
                    className={cn(
                      'flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-extrabold transition-colors md:px-6 md:text-lg',
                      t.title,
                      t.rowHover
                    )}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <span>{faq.q}</span>
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200',
                        t.badge,
                        isOpen && 'rotate-180'
                      )}
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={3} />
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="px-5 pb-6 md:px-6"
                  >
                    <p className="rounded-xl bg-white px-4 py-4 text-[15px] font-bold leading-relaxed text-black ring-1 ring-slate-900/5 md:text-base">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
