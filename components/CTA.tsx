import { Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { site, whatsappLink, defaultWhatsAppMessage } from '@/lib/site';

export function CTA() {
  return (
    <section id="contact" className="bg-white pb-20 pt-16 md:pb-24 md:pt-20">
      <div className="container-page">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 p-7 text-center text-white shadow-2xl shadow-blue-700/25 sm:p-10 md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-300/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/25 blur-3xl"
          />

          <div className="relative">
            <span className="chip bg-lime-300 text-ink shadow-sm shadow-lime-500/30">
              Get online
            </span>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
              Ready to get your business online?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-base font-bold leading-relaxed text-blue-50 md:text-lg">
              Tell us a little about your business and we will reply with a
              clear plan, timeline and monthly price. No pressure and no hidden
              charges.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={whatsappLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-white w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <a
                href="#pricing"
                className="btn btn-secondary w-full sm:w-auto"
              >
                View pricing <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
              <a
                href={site.phoneHref}
                className="flex items-center gap-4 rounded-2xl border border-white/25 bg-white/10 p-5 transition-colors hover:bg-white/20"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-300 text-ink">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-blue-100">
                    Call us
                  </span>
                  <span className="block text-base font-extrabold text-white">
                    {site.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={whatsappLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/25 bg-white/10 p-5 transition-colors hover:bg-white/20"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-blue-100">
                    WhatsApp
                  </span>
                  <span className="block text-base font-extrabold text-white">
                    {site.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 rounded-2xl border border-white/25 bg-white/10 p-5 transition-colors hover:bg-white/20 sm:col-span-2"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-blue-100">
                    Email us
                  </span>
                  <span className="block break-all text-base font-extrabold text-white sm:text-lg">
                    {site.email}
                  </span>
                </span>
              </a>
            </div>

            <p className="mt-6 text-sm font-bold text-blue-100">
              Monthly plans from{' '}
              <span className="font-extrabold text-lime-300">₹2,000</span> ·{' '}
              {site.tagline} · We usually reply the same working day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
