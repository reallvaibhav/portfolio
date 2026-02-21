import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import VentureShowcase from "./components/VentureShowcase";
import Resume from "./components/Resume";
import VibeSection from "./components/VibeSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import AnimatedBackground from "./components/AnimatedBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <CustomCursor />
      <Navbar />

      <div className="relative z-10">
        {/* Hero */}
        <Hero />

        {/* About Quote */}
        <section id="about" className="py-24 px-6 text-center max-w-4xl mx-auto">
          <p className="section-label mb-10">The Philosophy</p>
          <blockquote className="text-2xl md:text-4xl font-light font-serif leading-relaxed italic text-white/80">
            &ldquo;Strong foundation in data structures, algorithms, and backend
            system fundamentals — with a focus on writing clean, maintainable
            code and improving application performance.&rdquo;
          </blockquote>
          <div className="mt-8 w-12 h-[1px] bg-accent/30 mx-auto" />
        </section>

        {/* Venture Showcase (Projects) */}
        <VentureShowcase />

        {/* Tech Stack */}
        <TechStack />

        {/* Resume */}
        <Resume />

        {/* Vibe Section */}
        <VibeSection />

        {/* Contact / Booking */}
        <Contact />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
