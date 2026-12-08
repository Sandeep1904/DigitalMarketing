import { ExternalLink, Monitor, Layers } from 'lucide-react';

const projects = [
  {
    title: 'Heritage Hotel — Bhopal',
    category: 'Hospitality',
    desc: '170% increase in online bookings within 3 months. Room booking, gallery, and tariff pages.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
    tags: ['Booking', 'Gallery', 'SEO'],
  },
  {
    title: 'Multi-Speciality Clinic — Indore',
    category: 'Healthcare',
    desc: 'Doctor profiles, online appointment booking, patient testimonials, and location map.',
    image: 'https://images.unsplash.com/photo-1551089888-cd937b28e699?auto=format&fit=crop&w=600&q=80',
    tags: ['Appointments', 'Mobile-first', 'Local SEO'],
  },
  {
    title: 'Textile E-Commerce — Indore',
    category: 'Retail',
    desc: 'Maheshwari & Chanderi sarees store with payment gateway, product catalogue, and national shipping.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    tags: ['E-commerce', 'Payments', 'Shipping'],
  },
  {
    title: 'CAT Coaching Institute — Bhopal',
    category: 'Education',
    desc: 'Course listings, fee structure, enrolment forms, and student login portal.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    tags: ['Enrolment', 'Student Portal', 'CMS'],
  },
  {
    title: 'Real Estate Portal — Super Corridor, Indore',
    category: 'Real Estate',
    desc: 'Property listings, virtual tours, booking scheduler, and agent contact system.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80',
    tags: ['Listings', 'Virtual Tour', 'CRM'],
  },
  {
    title: 'Family Restaurant — MP Nagar, Bhopal',
    category: 'Food & Beverage',
    desc: 'Online menu, table reservations, event promotions, and WhatsApp ordering.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    tags: ['Reservations', 'Menu', 'WhatsApp'],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
              Work we have done
            </h2>
            <p className="mt-2 text-muted-foreground">
              Local businesses in Bhopal and Indore that trust us with their online presence.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="flex items-center gap-2 bg-white/90 px-3 py-1.5 rounded-lg backdrop-blur">
                    <ExternalLink className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium text-primary">View case study</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <Monitor className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded text-xs border border-border/50 text-muted-foreground bg-background"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
