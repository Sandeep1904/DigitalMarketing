import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

const promises = [
  {
    title: 'Built for every category of business',
    desc: 'Clinics, salons, shops, distributors, trainers, caterers, consultants and growing companies all get a website designed around how their customers actually buy.',
  },
  {
    title: 'Based in Bhopal, serving in MP',
    desc: 'Local support in MP means you can call, message or meet us in person. We explain everything in simple language, including Hindi, and stay reachable after launch.',
  },
  {
    title: 'We build, maintain and support it for you',
    desc: 'Your website stays in our hands for maintenance, security updates, backups and changes. If you ever decide to move out of our services, we make the code available to you after clearing any dues.',
  },
];

const whyUs = [
  'Written scope and fixed monthly price before we begin',
  'Two design revision rounds included before launch',
  'Progress updates on WhatsApp while we build',
  'Ongoing maintenance and changes for as long as you subscribe',
];

export function About() {
  const amber = tintStyles.amber;

  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <span className="chip bg-lime-300 text-ink shadow-sm shadow-lime-500/30">
              About us
            </span>
            <h2 className="section-title mt-4">
              A digital studio built for Bhopal
            </h2>
            <p className="mt-5 text-base font-bold leading-relaxed text-slate-700 md:text-lg">
              Most website companies sell templates dressed up as custom work.
              They hide pricing, take weeks to deliver and disappear after
              launch. We wanted to do the opposite: clear monthly plans, a
              custom-built website and a team that stays with you.
            </p>
            <p className="mt-4 text-base font-bold leading-relaxed text-slate-700 md:text-lg">
              Contemporary Software Solutions is a digital studio based in
              Bhopal, serving businesses across Madhya Pradesh. We build fast,
              mobile-first websites for all categories of business on modern
              code, deliver in 3-10 days and keep maintaining, updating and
              supporting your website on a simple monthly plan.
            </p>

            <ul className="mt-8 space-y-5">
              {promises.map((item, index) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span
                    className={cn(
                      'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                      index % 2 === 1
                        ? 'bg-lime-300 text-ink'
                        : 'bg-blue-600 text-white'
                    )}
                  >
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-base font-extrabold text-ink md:text-lg">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[15px] font-bold leading-relaxed text-slate-700">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={cn(
              'surface p-7 md:p-10',
              amber.card,
              amber.border
            )}
          >
            <span className="chip bg-lime-300 text-ink shadow-sm shadow-lime-500/30">
              Why businesses choose us
            </span>
            <h3
              className={cn(
                'mt-4 text-2xl font-extrabold leading-tight md:text-3xl',
                amber.title
              )}
            >
              Clear process. Honest pricing. Real support.
            </h3>
            <ul className="mt-7 space-y-4">
              {whyUs.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3.5 text-[15px] font-extrabold leading-snug text-ink ring-1 ring-inset ring-slate-200"
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                      index % 2 === 1
                        ? 'bg-lime-300 text-ink'
                        : 'bg-blue-600 text-white'
                    )}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p
              className={cn(
                'mt-7 text-sm font-bold leading-relaxed',
                amber.body
              )}
            >
              Have a question before starting? Read our{' '}
              <Link href="#faq" className="link-inline">
                frequently asked questions
              </Link>{' '}
              or message us on WhatsApp for a straight answer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
