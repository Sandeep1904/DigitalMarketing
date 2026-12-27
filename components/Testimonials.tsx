import { Quote, Star } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Tint, tintAt, tintStyles } from '@/lib/theme';
import { cn } from '@/lib/utils';

const testimonials: {
  name: string;
  role: string;
  initials: string;
  text: string;
  tint: Tint;
}[] = [
  {
    name: 'Sushil',
    role: 'Salon Owner',
    initials: 'S',
    tint: tintAt(0),
    text: 'I had been putting off a website for my salon for two years because I thought it would be expensive and complicated. The team sat with me, understood how my bookings work, and put up a clean page where customers can see my services, prices and photos and message me directly on WhatsApp. Now people walk in saying they found us online. The monthly plan is affordable, and any small change I ask for gets done quickly.',
  },
  {
    name: 'Rakesh Sahu',
    role: 'FMCG Distributor',
    initials: 'RS',
    tint: tintAt(1),
    text: 'Earlier, shopkeepers would call me for rates and schemes and I would have to repeat the same thing all day. Now I share one link where they can see my full product range and send their order on WhatsApp. The website was ready in about a week, and they explained everything in Hindi so my staff could also update the item list. Very practical people to work with.',
  },
  {
    name: 'Akhilesh Sharma',
    role: 'Fitness Trainer',
    initials: 'AS',
    tint: tintAt(2),
    text: 'My clients kept asking for batch timings and fees on WhatsApp, and I was losing time replying to each one. The team made a simple, fast site with my batches, timings, fees and a direct call button. It works smoothly even on slow mobile networks, which matters because most of my clients use phones. They also helped me set up my Google listing. I recommend them to every trainer I know.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our clients say"
          subtitle="Real feedback from business owners we work with in and around Bhopal."
          tint="amber"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => {
            const t = tintStyles[item.tint];
            const limeAvatar = index % 2 === 1;
            return (
              <figure
                key={item.name}
                className={cn(
                  'surface flex flex-col p-7 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/10 md:p-8',
                  t.card,
                  t.border
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className={cn('h-7 w-7', t.accent)} />
                </div>

                <blockquote
                  className={cn(
                    'mt-4 flex-1 text-[15px] font-bold leading-relaxed',
                    t.body
                  )}
                >
                  &ldquo;{item.text}&rdquo;
                </blockquote>

                <figcaption
                  className={cn(
                    'mt-6 flex items-center gap-3 border-t pt-5',
                    t.divider
                  )}
                >
                  <span
                    className={cn(
                      'flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-extrabold',
                      limeAvatar
                        ? 'bg-lime-300 text-ink'
                        : 'bg-blue-600 text-white'
                    )}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <div>
                    <p className={cn('text-base font-extrabold', t.title)}>
                      {item.name}
                    </p>
                    <p className={cn('text-sm font-bold', t.accent)}>
                      {item.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
