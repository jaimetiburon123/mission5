import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Stats from "./components/Stats";
import Formats from "./components/Formats";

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

        {/* Temporary: the next sections arrive in step 5 */}
        <section className="mx-auto max-w-6xl px-gutter py-16 text-center">
          <p className="font-display text-2xl font-semibold text-pitch-700 uppercase dark:text-pitch-300">
            More sections coming soon…
          </p>
        </section>
      </main>
    </div>
  );
}
