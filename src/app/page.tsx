import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhoWeAre from "@/components/WhoWeAre";
import PartnerSection from "@/components/PartnerSection";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <main className="flex-1">
                <HeroSection />
                <WhoWeAre />
                <PartnerSection />
                <HowItWorks />
                <Testimonials />
                <CTABanner />
            </main>
            <Footer />
        </>
    );
}
