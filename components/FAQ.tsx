'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

type Faq = {
  q: string;
  a: string;
};

const groups: {
  title: string;
  id: string;
  faqs: Faq[];
}[] = [
  {
    title: 'Plans and pricing',
    id: 'plans',
    faqs: [
      {
        q: 'What is included in the monthly price?',
        a: 'Your monthly plan covers design, development, mobile responsiveness, basic SEO, SSL setup, WhatsApp integration, maintenance, security updates, backups and the change requests included in your plan. Domain registration and annual hosting are billed separately at actual cost, usually around ₹3,000 to ₹5,000 per year, and GST applies extra.',
      },
      {
        q: 'Do I have to pay a one-time development fee?',
        a: 'No. We do not charge a one-time development fee. You pay a monthly plan that starts when we begin your project, and the same monthly amount continues for as long as you use our services.',
      },
      {
        q: 'How do payments work?',
        a: 'Our plans are monthly. The first monthly fee is payable in advance to start your project, and the same amount is billed every month from your start date. You get a proper invoice for each payment, and GST applies extra. Full details are in our terms of service.',
      },
      {
        q: 'What is a CMS?',
        a: 'A CMS (content management system) is a simple admin panel that lets you edit text, photos, prices and blog posts yourself without touching code. It is included in the Scale plan and can be added to other plans on request.',
      },
      {
        q: 'How long does it take to get a website live?',
        a: 'Most websites go live in 3 to 10 days once we have your content and approvals: Starter in 3 to 5 days, Growth in 5 to 7 days and Scale in 7 to 10 days. Larger custom projects usually take 2 to 4 weeks depending on the features you need.',
      },
    ],
  },
  {
    title: 'Websites and support',
    id: 'support',
    faqs: [
      {
        q: 'Do you use templates like WordPress or Shopify?',
        a: 'No. Every website is coded from scratch, so you are never limited by a template. We build, host and maintain it for you as part of your monthly plan.',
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
    ],
  },
];

function FaqGroup({
  title,
  id,
  faqs,
}: {
  title: string;
  id: string;
  faqs: Faq[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <h3 className="text-xl font-extrabold text-ink md:text-2xl">{title}</h3>
      <div className="mt-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={faq.q}
              className="border-t border-slate-300 last:border-b"
            >
              <h4>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-extrabold text-ink transition-colors hover:text-blue-700 md:text-lg"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${id}-${i}`}
                  id={`faq-button-${id}-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <Minus
                      className="h-4 w-4 shrink-0 text-blue-600"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  ) : (
                    <Plus
                      className="h-4 w-4 shrink-0 text-blue-600"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </h4>
              {isOpen && (
                <div
                  id={`faq-panel-${id}-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${id}-${i}`}
                >
                  <p className="pb-6 pr-6 text-[15px] font-bold leading-relaxed text-slate-600 md:text-base">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="section-pad bg-slate-50">
      <div className="container-page">
        <div className="mx-auto max-w-5xl">
          <span className="chip bg-lime-300 text-ink shadow-sm shadow-lime-500/30">
            FAQ
          </span>
          <h2 className="section-title mt-4">Common questions</h2>

          <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            {groups.map((group) => (
              <FaqGroup
                key={group.id}
                title={group.title}
                id={group.id}
                faqs={group.faqs}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
