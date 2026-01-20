import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ToolsSection from "@/components/ToolsSection";
import WhySection from "@/components/WhySection";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";

export default function Home() {
    return (
        <main className="relative min-h-screen">
            <AnimatedBackground />
            <Header />
            <Hero />
            <ToolsSection />
            <WhySection />
            <Footer />
        </main>
    );
}
