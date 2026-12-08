import Link from 'next/link';
import { ArrowRight, Play, Phone, Send, Check, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const WHATSAPP_NUMBER = '+91 XXXXXXXXXX';
const PHONE_NUMBER = '+91 XXXXXXXXXX';

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-muted/30" />
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-6 uppercase tracking-wider">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
          </span>
          Based in Bhopal · Serving MP
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-balance">
          Custom Websites for{' '}
          <br />
          <span className="text-primary">Bhopal &amp; Indore Businesses</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
          We build fast, mobile-first websites that actually bring you customers —
          delivered in days, priced transparently, and 100% customised to your
          business. No templates. No hidden charges.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#pricing"
            className="flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-6 text-primary-foreground font-medium shadow-lg shadow-primary/25 hover:shadow-primary/35 transition-all"
          >
            See Pricing <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '').replace(/\s/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 font-medium transition-colors hover:bg-secondary"
          >
            <Send className="h-4 w-4" /> WhatsApp Query
          </a>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Live in 3–10 days, guaranteed</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <span>{PHONE_NUMBER}</span>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border/50 pt-8">
          <div className="text-left">
            <div className="text-2xl font-bold text-primary">3–10 days</div>
            <div className="text-sm text-muted-foreground">Guaranteed delivery</div>
          </div>
          <div className="text-left">
            <div className="text-2xl font-bold text-primary">₹ Transparent</div>
            <div className="text-sm text-muted-foreground">No hidden charges</div>
          </div>
          <div className="text-left">
            <div className="text-2xl font-bold text-primary">100%</div>
            <div className="text-sm text-muted-foreground">Custom, not templated</div>
          </div>
          <div className="text-left">
            <div className="text-2xl font-bold text-primary">Full Code</div>
            <div className="text-sm text-muted-foreground">Handed over to you</div>
          </div>
        </div>
      </div>
    </section>
  );
}
