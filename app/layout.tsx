import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Contemporary Software Solutions | Custom websites for all businesses',
  description:
    'Digital studio based in Bhopal, serving in MP. We build fast, mobile-first custom websites for all categories of business. Live in 3-10 days with ongoing changes, maintenance and lifelong support on a simple monthly plan, local support in MP and transparent monthly pricing.',
  keywords: [
    'custom website development Bhopal',
    'website design studio Madhya Pradesh',
    'mobile first website for small business',
    'ecommerce website Bhopal',
    'digital studio Bhopal',
    'Contemporary Software Solutions',
  ],
  openGraph: {
    title: 'Contemporary Software Solutions | Custom websites for all businesses',
    description:
      'Fast, mobile-first custom websites for all categories of business. Live in 3-10 days with ongoing changes, maintenance and lifelong support on a simple monthly plan. Based in Bhopal, serving in MP.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Contemporary Software Solutions',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${jakarta.variable} font-sans font-bold antialiased`}>
        {children}
      </body>
    </html>
  );
}
