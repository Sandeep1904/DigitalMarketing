import Link from 'next/link';
import { site } from '@/lib/site';

const exploreLinks = [
  { name: 'Services', href: '/#services' },
  { name: 'Pricing', href: '/#pricing' },
  { name: 'Our work', href: '/#portfolio' },
  { name: 'Process', href: '/#process' },
];

const studioLinks = [
  { name: 'Our team', href: '/#team' },
  { name: 'About us', href: '/#about' },
  { name: 'FAQ', href: '/#faq' },
  { name: 'Contact', href: '/#contact' },
];

const legalLinks = [
  { name: 'Privacy policy', href: '/privacy' },
  { name: 'Terms of service', href: '/terms' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-900">
      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="flex w-fit items-center gap-2.5">
              <img
                src="/images/logo-icon.png"
                alt=""
                width={44}
                height={51}
                className="h-11 w-auto"
              />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                  Contemporary
                </span>
                <span className="mt-1 text-[11px] font-bold tracking-wide text-slate-600 sm:text-xs">
                  Software Solutions
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm font-bold leading-relaxed text-slate-700">
              A digital studio building fast, mobile-first websites for all
              categories of business. {site.tagline}.
            </p>
            <div className="mt-5 space-y-1.5 text-sm font-bold text-slate-600">
              <p>
                <a href={site.phoneHref} className="hover:text-blue-700">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all hover:text-blue-700"
                >
                  {site.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-base font-extrabold text-ink">Explore</p>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-bold text-slate-700 transition-colors hover:text-blue-700"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-base font-extrabold text-ink">Studio</p>
            <ul className="space-y-2.5">
              {studioLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-bold text-slate-700 transition-colors hover:text-blue-700"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-4 text-base font-extrabold text-ink">Legal</p>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-bold text-slate-700 transition-colors hover:text-blue-700"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-bold leading-relaxed text-slate-600">
              Monthly plans from ₹2,000. GST applies extra. Domain and hosting
              are billed separately at actual cost.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-7 md:flex-row">
          <p className="text-sm font-bold text-slate-600">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-sm font-bold text-slate-600 transition-colors hover:text-blue-700"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="text-sm font-bold text-slate-600 transition-colors hover:text-blue-700"
            >
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
