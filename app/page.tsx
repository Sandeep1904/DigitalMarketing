import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TrustBar } from '@/components/TrustBar';
import { Services } from '@/components/Services';
import { Pricing } from '@/components/Pricing';
import { Process } from '@/components/Process';
import { Portfolio } from '@/components/Portfolio';
import { Testimonials } from '@/components/Testimonials';
import { Team } from '@/components/Team';
import { About } from '@/components/About';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-[72px]">
        <Hero />
        <TrustBar />
        <Services />
        <Pricing />
        <Process />
        <Portfolio />
        <Testimonials />
        <Team />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
