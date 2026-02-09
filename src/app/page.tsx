import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExpertiseGrid from "@/components/ExpertiseGrid";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import MediaWall from "@/components/MediaWall";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <ExpertiseGrid />
      <Testimonials />
      <MediaWall />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
