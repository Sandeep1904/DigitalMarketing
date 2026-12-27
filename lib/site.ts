export const site = {
  name: 'Contemporary Software Solutions',
  tagline: 'Based in Bhopal, serving in MP',
  phoneDisplay: '+91 89825 59141',
  phoneHref: 'tel:+918982559141',
  whatsappNumber: '918982559141',
  email: 'yallappahugar12@gmail.com',
  portfolio: {
    playnent: 'https://playnent.com',
    propertySearch: 'https://propertysearch-bhopal.vercel.app/',
    purplekicks: 'https://purplekicks.com',
    manas: 'https://manas-catering.vercel.app/',
    accounting: 'https://purplekicks.com/accountingservices.html',
    easeOfCatering: 'https://ease-of-catering.vercel.app/',
  },
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ''
  }`;

export const defaultWhatsAppMessage =
  'Hi, I want a free website quote for my business.';

export const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Work', href: '#portfolio' },
  { name: 'Process', href: '#process' },
  { name: 'Team', href: '#team' },
  { name: 'FAQ', href: '#faq' },
] as const;
