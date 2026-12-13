import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function App() {
  return (
    <div className="min-h-screen bg-chalk font-sans text-pitch-950">
      <Navbar />
      <main>
        <Hero />

        {/* Temporary: the next sections arrive in steps 2–5 */}
        <section className="mx-auto max-w-6xl px-gutter py-16 text-center">
          <p className="font-display text-2xl font-semibold text-pitch-700 uppercase">
            More sections coming soon…
          </p>
        </section>
      </main>
    </div>
  );
}
