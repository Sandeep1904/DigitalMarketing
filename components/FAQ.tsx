'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { tintAt, tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

const faqs = [
  {
    q: 'How long does it take to get a website live?',
    a: 'Our Starter package goes live in 3 days, Growth in 7 days and Scale in 10 days once we have your content and approvals. Larger custom projects usually take 2 to 4 weeks depending on the features you need.',
  },
  {
    q: 'Do you use templates like WordPress or Shopify?',
    a: 'No. Every website is coded from scratch, so you are never limited by a template. You get 100% full code and there is no vendor lock-in.',
  },
  {
    q: 'What is included in the price?',
    a: 'The listed price covers design, development, mobile responsiveness, basic SEO, SSL setup, domain guidance and WhatsApp integration. Domain registration and annual hosting are billed separately at actual cost, usually around ₹3,000 to ₹5,000 per year, and GST applies extra.',
  },
  {
    q: 'What is a CMS?',
    a: 'A CMS (content management system) is a simple admin panel that lets you edit text, photos, prices and blog posts yourself without touching code. It is included in the Scale package and can be added to other packages on request.',
  },
  {
    q: 'Do you work with businesses outside Bhopal?',
    a: 'Yes. We are based in Bhopal with local support in MP, and we work with clients across India online over calls, WhatsApp and email. In-person meetings are available in and around Bhopal.',
  },
  {
    q: 'Will I be able to update the website myself?',
    a: 'Yes. If your package includes a CMS, you can edit text, photos and prices yourself after a short handover session. If you prefer, our maintenance plan covers content updates for you.',
  },
  {
    q: 'How do payments work?',
    a: 'We usually take 50% advance to book your project and the balance before launch. Every project starts with a written scope, timeline and price, and you get a proper invoice for each payment. Full details are in our terms of service.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. Every package includes free support for 1 to 6 months depending on the plan. After that you can choose an affordable maintenance plan for updates, fixes and content changes.',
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
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-extrabold text-ink transition-colors hover:bg-white/40 md:px-6 md:text-lg"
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
                    <p className="rounded-xl bg-white/75 px-4 py-4 text-[15px] font-bold leading-relaxed text-black md:text-base">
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
