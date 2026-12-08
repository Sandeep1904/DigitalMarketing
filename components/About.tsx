import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
              A website studio built for Bhopal
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Most website companies in Bhopal and Indore sell you templates dressed up as
              "custom websites." They hide pricing, take weeks to deliver, and lock you into
              monthly fees.
            </p>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              We are different. We are a local team that builds fully custom websites on
              Next.js — anything you need, no template limits, delivered in days with
              transparent pricing you can see right here on our site.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                <span>
                  Based in Bhopal — face-to-face consultations available across MP Nagar and
                  surrounding areas.
                </span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                <span>
                  Serving Indore too — Vijay Nagar, Super Corridor, and beyond.
                </span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                <span>
                  No vendor lock-in — you own the code, domain, and hosting.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-secondary p-8 md:p-12">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">Office</p>
                  <p className="text-sm text-muted-foreground">MP Nagar Zone-2, Bhopal, MP 462011</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">Call us</p>
                  <p className="text-sm text-muted-foreground">+91 XXXXXXXXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-muted-foreground">hello@yourfirm.in</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">Business Hours</p>
                  <p className="text-sm text-muted-foreground">Mon–Sat, 10:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
