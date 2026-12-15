import Link from 'next/link';
import { ArrowLeft, Mail, MessageCircle, Phone } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { tintAt, tintStyles } from '@/lib/theme';
import { site, whatsappLink, defaultWhatsAppMessage } from '@/lib/site';
import { cn } from '@/lib/utils';

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-[72px]">
        <div className="container-page pb-20 pt-12 md:pb-24 md:pt-16">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 underline decoration-2 underline-offset-4 hover:text-blue-900"
            >
              <ArrowLeft className="h-4 w-4" /> Back to home
            </Link>

            <div className="mt-6">
              <span className="chip border border-indigo-200 bg-indigo-50 text-indigo-800">
                {eyebrow}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl">
                {title}
              </h1>
              <p className="mt-3 text-sm font-bold text-slate-600 md:text-base">
                Last updated: {updated}
              </p>
              <p className="mt-5 text-base font-bold leading-relaxed text-slate-800 md:text-lg">
                {intro}
              </p>
            </div>

            <div className="mt-10 space-y-5">
              {sections.map((section, i) => {
                const t = tintStyles[tintAt(i)];
                return (
                  <section
                    key={section.heading}
                    className={cn('surface p-6 md:p-8', t.card, t.border)}
                  >
                    <h2
                      className={cn(
                        'text-xl font-extrabold leading-snug md:text-2xl',
                        t.title
                      )}
                    >
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 40)}
                        className={cn(
                          'mt-3 text-[15px] font-bold leading-relaxed md:text-base',
                          t.body
                        )}
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet.slice(0, 40)}
                            className={cn(
                              'flex items-start gap-3 text-[15px] font-bold leading-relaxed md:text-base',
                              t.body
                            )}
                          >
                            <span
                              className={cn(
                                'mt-2 h-2 w-2 shrink-0 rounded-full',
                                t.badge
                              )}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>

            <div className="surface surface-indigo mt-10 p-6 md:p-8">
              <h2 className="text-xl font-extrabold text-white md:text-2xl">
                Questions or requests?
              </h2>
              <p className="mt-2 text-[15px] font-bold leading-relaxed text-blue-50 md:text-base">
                For any question about this document or your personal data,
                contact {site.name} using the details below. We aim to respond
                within 30 days.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={site.phoneHref}
                  className="btn btn-secondary px-5 py-3 text-sm"
                >
                  <Phone className="h-4 w-4" /> {site.phoneDisplay}
                </a>
                <a
                  href={whatsappLink(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-5 py-3 text-sm"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="btn btn-white px-5 py-3 text-sm"
                >
                  <Mail className="h-4 w-4" /> Email us
                </a>
              </div>
              <p className="mt-4 break-all text-sm font-bold text-blue-100">
                Email: {site.email}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
