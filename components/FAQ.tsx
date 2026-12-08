export function FAQ() {
  const faqs = [
    {
      q: 'How long does it take to get a website live?',
      a:
        'Our Starter package goes live in 3 days, Growth in 7 days, and Scale in 10 days — guaranteed. Custom projects take 2–4 weeks depending on complexity. We back this with a delivery SLA.',
    },
    {
      q: 'Do you use templates like WordPress or Shopify?',
      a:
        'No. We build everything custom-coded on Next.js. You are not limited by any template platform, and there is zero vendor lock-in — you own the full source code.',
    },
    {
      q: 'What is included in the price?',
      a:
        'The listed price includes design, development, mobile responsiveness, basic SEO, SSL setup, domain guidance, and WhatsApp integration. Domain and annual hosting are billed separately (typically ₹3,000–₹5,000/year).',
    },
    {
      q: 'Can you help businesses in Indore too?',
      a:
        'Yes. We serve both Bhopal and Indore, with face-to-face consultations available in both cities. Remote clients across MP and India are also welcome.',
    },
    {
      q: 'Will I be able to update the website myself?',
      a:
        'Yes. We can add a simple Content Management System (CMS) so you can edit text, images, and prices yourself. We also offer maintenance plans if you prefer us to handle it.',
    },
    {
      q: 'Do you provide support after launch?',
      a:
        'Yes. Every package includes free support (1–6 months depending on tier). After that, we offer affordable annual maintenance with a defined response-time SLA.',
    },
  ];

  return (
    <section id="faq" className="pt-20 pb-24 bg-secondary/30">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything local business owners ask us before starting.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-border rounded-xl bg-card overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left text-lg font-medium transition-colors hover:bg-secondary/50"
                aria-expanded={false}
              >
                {faq.q}
              </button>
              <div className="px-6 pb-4 text-muted-foreground text-sm leading-relaxed">
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
