'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone, Mail, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

const WHATSAPP_NUMBER = '+91 XXXXXXXXXX';
const PHONE_NUMBER = '+91 XXXXXXXXXX';
const EMAIL = 'hello@yourfirm.in';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className="fixed z-50 w-full top-0 start-0 border-b border-border/60 bg-background/80 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="flex h-16 items-center justify-between px-4 md:px-8">
        <Link
          href="#home"
          className="flex items-center gap-2"
          aria-label="Bhopal Web Studio home"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20">
            BW
          </div>
          <span className="text-xl font-display font-bold tracking-tight">Bhopal Web Studio</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="transition-colors hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '').replace(/\s/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary text-primary bg-primary/5 hover:bg-primary/10 transition-colors"
          >
            <Send className="h-4 w-4" /> WhatsApp
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="md:hidden absolute top-16 left-0 w-full border-t border-border bg-background px-4 pb-6 space-y-4"
          role="menu"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-secondary hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="px-4 py-2 border-t border-border/50 mt-2 space-y-2">
            <div className="flex items-center gap-3 px-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{PHONE_NUMBER}</span>
            </div>
            <div className="flex items-center gap-3 px-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{EMAIL}</span>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '').replace(/\s/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2 rounded-lg border border-primary text-primary bg-primary/5 text-center font-medium"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
