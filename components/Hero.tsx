import Link from 'next/link';
import { ArrowRight, Check, MessageCircle, MapPin } from 'lucide-react';
import { site, whatsappLink, defaultWhatsAppMessage } from '@/lib/site';

const quickPoints = [
  'No templates',
  'No hidden charges',
  'Local support in MP',
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pb-14 pt-28 md:pb-20 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(37,99,235,0.16),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 -z-10 h-72 w-72 rounded-full bg-lime-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-48 -z-10 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl"
      />

      <div className="container-page text-center">
        <span className="chip bg-lime-300 text-ink shadow-sm shadow-lime-500/30">
          <MapPin className="h-4 w-4" />
          Digital studio · {site.tagline}
        </span>

        <h1 className="mx-auto mt-6 max-w-5xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-7xl">
          Custom websites for{' '}
          <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
            all categories
          </span>{' '}
          of business
        </h1>

        <div className="relative mx-auto mt-9 max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-8 text-white shadow-2xl shadow-blue-700/25 md:px-12 md:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-300/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-blue-400/20 blur-2xl"
          />

          <p className="relative text-balance text-xl font-extrabold leading-snug md:text-2xl lg:text-[32px] lg:leading-[1.3]">
            Build fast, mobile-first websites that bring you customers.
            <br className="hidden sm:block" /> Live in{' '}
            <span className="text-lime-300">3-10 days</span> with{' '}
            <span className="text-lime-300">lifelong support</span> and ongoing
            changes on one simple monthly plan.
          </p>
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="#pricing" className="btn btn-primary w-full sm:w-auto">
            See pricing <ArrowRight className="h-5 w-5" />
          </Link>
          <a
            href={whatsappLink(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp w-full sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {quickPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-sm font-bold text-slate-700 md:text-base"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
