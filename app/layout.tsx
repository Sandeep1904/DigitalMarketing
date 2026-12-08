import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'Bhopal Web Studio | Custom Website Design & Development in Bhopal',
  description:
    'Custom websites for Bhopal & Indore businesses. Transparent pricing, fast delivery (3-10 days), fully customised — no templates. WhatsApp us for a free quote.',
  keywords: [
    'website design company in Bhopal',
    'website developer Indore',
    'custom website development Madhya Pradesh',
    'business website Bhopal price',
    'ecommerce website Indore',
  ],
  openGraph: {
    title: 'Bhopal Web Studio | Custom Website Design & Development in Bhopal',
    description:
      'Custom websites for Bhopal & Indore businesses. Transparent pricing, fast delivery, fully customised — no templates.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
