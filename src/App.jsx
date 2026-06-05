import { motion, useScroll, useSpring } from "framer-motion";
import useLenis from "./lib/useLenis";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import PainPoints from "./components/PainPoints";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import UnfairAdvantage from "./components/UnfairAdvantage";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Founder from "./components/Founder";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  useLenis();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <div className="noise relative min-h-screen bg-ink-900 text-cream">
      <CustomCursor />
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-ember to-ember-300"
      />

      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <PainPoints />
        <Features />
        <HowItWorks />
        <UnfairAdvantage />
        <Services />
        <Pricing />
        <Founder />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
