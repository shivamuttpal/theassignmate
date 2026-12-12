import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProofCarousel } from "@/components/ProofCarousel";
import {
  AmitySection,
  FAQ,
  FinalCTA,
  Footer,
  HowItWorks,
  Contact,
  Services,
  Stats,
  Testimonials,
  WhatsAppFab,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <AmitySection />
        <ProofCarousel />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
