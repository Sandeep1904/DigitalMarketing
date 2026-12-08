import { Quote, Star, MapPin } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Verma',
    business: 'Madhya Pradesh Tours, Bhopal',
    location: 'Bhopal, MP',
    rating: 5,
    text:
      'The team understood our vision perfectly. Our new website loads in 1.3 seconds and has reduced bounce rate by 40%. Online bookings are up significantly.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Pooja Sharma',
    business: 'Gulmohar Consumer Goods, Bhopal',
    location: 'MP Nagar, Bhopal',
    rating: 5,
    text:
      'Got our e-commerce site live in under a week. Transparent pricing, no hidden charges, and they handed over full source code. Highly recommended.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Dr. Suresh Patel',
    business: 'Patel Dental Clinic, Indore',
    location: 'Vijay Nagar, Indore',
    rating: 5,
    text:
      'Patients now book appointments online directly. The site works perfectly on mobile, and we get calls from Google searches every week.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="pt-20 pb-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
            What our clients say
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real feedback from businesses in Bhopal and Indore.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-card p-8">
              <div className="flex items-center gap-2 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <Quote className="h-5 w-5 text-primary mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.business} · {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
