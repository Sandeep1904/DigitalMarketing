import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Tint, tintAt, tintStyles } from '@/lib/theme';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

const team: {
  name: string;
  role: string;
  photo: string;
  photoPosition: string;
  bio: string;
  highlights: string[];
  linkLabel: string;
  linkHref: string;
  tint: Tint;
}[] = [
  {
    name: 'Sandeep Hugar',
    role: 'Co-founder · Strategy, product and AI',
    photo: '/images/team-sandeep.jpg',
    photoPosition: 'object-center',
    bio: 'Sandeep is an AI solutions and deployment strategist with an MSc in Behavioural Economics (Distinction) from City St George\'s, University of London and a Stanford-selected wet-lab research workshop on his profile. He builds production AI agents for enterprise clients at Joblogic UK in London and has shipped four zero-to-one products. At Contemporary Software Solutions he leads strategy, product design and modern web and AI builds.',
    highlights: [
      'AI and product strategy',
      'MSc Behavioural Economics',
      'Based in London, UK',
    ],
    linkLabel: 'View full profile',
    linkHref: site.portfolio.purplekicks,
    tint: tintAt(0),
  },
  {
    name: 'Yallappa Hugar',
    role: 'Co-founder · Finance, compliance and client operations',
    photo: '/images/team-yallappa.jpg',
    photoPosition: 'object-top',
    bio: 'Yallappa runs Accounting Solutions, an accounting and taxation practice based in Neelbad, Bhopal. He helps individuals, professionals and small businesses with ITR filing, GST returns, TDS compliance and bookkeeping. At Contemporary Software Solutions he looks after finance, compliance and client operations, so every project stays clear on scope, pricing and timelines.',
    highlights: [
      'Accounting and taxation',
      'GST, TDS and ITR',
      'Based in Bhopal, MP',
    ],
    linkLabel: 'View accounting services',
    linkHref: site.portfolio.accounting,
    tint: tintAt(1),
  },
];

export function Team() {
  return (
    <section id="team" className="section-pad bg-slate-50/70">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our team"
          title="The people behind the studio"
          subtitle="Two professionals with complementary strengths: technology and product on one side, finance and compliance on the other."
          tint="mint"
        />

        <div className="grid gap-7 lg:grid-cols-2">
          {team.map((member, index) => {
            const t = tintStyles[member.tint];
            const limeFrame = index % 2 === 1;
            return (
              <article
                key={member.name}
                className={cn(
                  'surface flex flex-col gap-6 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/10 sm:flex-row md:p-8',
                  t.card,
                  t.border
                )}
              >
                <div className="mx-auto w-40 shrink-0 sm:mx-0 sm:w-44">
                  <div
                    className={cn(
                      'aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-lg ring-4',
                      limeFrame ? 'ring-lime-300/80' : 'ring-blue-100'
                    )}
                  >
                    <img
                      src={member.photo}
                      alt={`${member.name}, ${member.role}`}
                      width={440}
                      height={550}
                      loading="lazy"
                      className={cn(
                        'h-full w-full object-cover',
                        member.photoPosition
                      )}
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col">
                  <h3 className={cn('text-2xl font-extrabold', t.title)}>
                    {member.name}
                  </h3>
                  <p className={cn('mt-1 text-sm font-extrabold', t.accent)}>
                    {member.role}
                  </p>
                  <p
                    className={cn(
                      'mt-4 text-[15px] font-bold leading-relaxed',
                      t.body
                    )}
                  >
                    {member.bio}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {member.highlights.map((item) => (
                      <span
                        key={item}
                        className={cn(
                          'rounded-lg px-2.5 py-1 text-xs font-extrabold',
                          t.chip
                        )}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={member.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-extrabold underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80',
                      t.accent
                    )}
                  >
                    {member.linkLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
