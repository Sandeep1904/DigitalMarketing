import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';

const WHATSAPP_NUMBER = '+91 XXXXXXXXXX';
const PHONE_NUMBER = '+91 XXXXXXXXXX';
const EMAIL = 'hello@yourfirm.in';

export function CTA() {
  return (
    <section id="contact" className="pt-20 pb-24">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="rounded-2xl border border-primary bg-primary p-10 md:p-16 text-primary-foreground text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 relative z-10">
            Ready to get your business online?
          </h2>
          <p className="text-lg mb-8 opacity-90 relative z-10">
            Get a free quote in 24 hours. WhatsApp us or fill the form — we respond fast.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link href="#pricing" className="flex items-center justify-center gap-2 bg-white text-primary px-6 py-3 rounded-lg font-medium shadow-lg shadow-black/20 hover:bg-primary/90 transition-colors">
              View Pricing <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '').replace(/\s/g, '')}?text=Hi%2C%20I%20want%20a%20free%20website%20quote%20for%20my%20business.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-white/20 bg-white/10 px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-colors backdrop-blur"
            >
              <Phone className="h-4 w-4" /> WhatsApp Query
            </a>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6 text-left relative z-10">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5" />
              <div>
                <p className="text-sm font-medium">Call us</p>
                <p className="text-sm">{PHONE_NUMBER}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-sm">{EMAIL}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-[10px] font-bold">WA</span>
              </div>
              <div>
                <p className="text-sm font-medium">WhatsApp</p>
                <p className="text-sm">{WHATSAPP_NUMBER}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
