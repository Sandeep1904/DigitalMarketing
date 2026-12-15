'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react';
import { navLinks, site, whatsappLink, defaultWhatsAppMessage } from '@/lib/site';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const prefix = isHome ? '' : '/';

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <nav
        className="container-page flex h-[72px] items-center justify-between gap-3"
        aria-label="Main navigation"
      >
        <Link
          href={isHome ? '#home' : '/'}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${site.name} home`}
          onClick={() => setIsOpen(false)}
        >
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

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={`${prefix}${link.href}`}
              className="text-[15px] font-bold text-slate-700 transition-colors hover:text-blue-700"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href={`${prefix}#contact`}
            className="btn btn-primary px-5 py-2.5 text-sm"
          >
            Get online
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={`${prefix}#contact`}
            className="btn btn-primary hidden px-4 py-2 text-sm sm:inline-flex"
            onClick={() => setIsOpen(false)}
          >
            Get online
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-ink transition-colors hover:bg-slate-100"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute left-0 top-full w-full border-b border-slate-200 bg-white px-4 pb-6 pt-3 shadow-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={`${prefix}${link.href}`}
                className="rounded-xl px-4 py-3 text-base font-bold text-slate-800 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-3 space-y-2 rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 text-sm font-bold text-ink"
              onClick={() => setIsOpen(false)}
            >
              <Phone className="h-4 w-4 text-indigo-700" />
              {site.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-3 break-all text-sm font-bold text-ink"
              onClick={() => setIsOpen(false)}
            >
              <Mail className="h-4 w-4 shrink-0 text-indigo-700" />
              {site.email}
            </a>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              href={`${prefix}#contact`}
              className="btn btn-primary px-4 py-3 text-sm"
              onClick={() => setIsOpen(false)}
            >
              Get online
            </Link>
            <a
              href={whatsappLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-4 py-3 text-sm"
              onClick={() => setIsOpen(false)}
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
