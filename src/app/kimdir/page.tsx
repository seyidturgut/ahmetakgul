import Navbar from "@/components/Navbar";
import HeroProfile from "@/components/about/HeroProfile";
import BioStory from "@/components/about/BioStory";
import Timeline from "@/components/about/Timeline";
import AboutStats from "@/components/about/AboutStats";
import Certificates from "@/components/about/Certificates";
import MediaCards from "@/components/about/MediaCards";
import ValuesSection from "@/components/about/ValuesSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function KimdirPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <HeroProfile />
            <BioStory />
            <AboutStats />
            <Timeline />
            <ValuesSection />
            <MediaCards />
            <Certificates />
            <CTA />
            <Footer />
        </main>
    );
}
