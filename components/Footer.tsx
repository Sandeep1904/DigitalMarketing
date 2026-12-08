import Link from 'next/link';

const WHATSAPP_NUMBER = '+91 XXXXXXXXXX';
const PHONE_NUMBER = '+91 XXXXXXXXXX';
const EMAIL = 'hello@yourfirm.in';

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Process', href: '#process' },
  { name: 'About', href: '#about' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                BW
              </div>
              <span className="text-lg font-display font-bold tracking-tight">Bhopal Web Studio</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Custom websites for Bhopal &amp; Indore businesses. Transparent pricing, fast
              delivery, 100% customised — no templates.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider mb-4">Company</p>
            <ul className="space-y-2">
              {footerLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider mb-4">Contact</p>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                {PHONE_NUMBER}
              </li>
              <li className="text-sm text-muted-foreground">{EMAIL}</li>
              <li className="text-sm text-muted-foreground">
                MP Nagar Zone-2, Bhopal, MP
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider mb-4">Quick Start</p>
            <ul className="space-y-2">
              {footerLinks.slice(4).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Bhopal Web Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '').replace(/\s/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            >
              <span className="text-green-500">WhatsApp</span>
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
