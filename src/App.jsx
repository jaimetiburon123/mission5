import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Formats from "./components/Formats";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-chalk font-sans text-pitch-950 transition-colors duration-300 dark:bg-pitch-950 dark:text-chalk">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Formats />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
