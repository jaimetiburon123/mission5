import Badge from "./ui/Badge";
import Button from "./ui/Button";

// Entrance animation (bonus): each piece slides up one after another.
// motion-safe: only for people who haven't asked their system to reduce motion
export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-pitch-stripes border-b-8 border-chalk text-chalk dark:bg-pitch-stripes-night dark:border-pitch-800"
    >
      {/* Flexbox in a column: everything centred, one item under another */}
      <div className="mx-auto flex max-w-4xl flex-col items-center px-gutter py-20 text-center md:py-28 lg:py-36">
        <Badge variant="outline" className="motion-safe:animate-fade-up">Season 2027 · Registrations open</Badge>

        {/* Mobile-first: text-5xl on phones, bigger from md: and lg: */}
        <h1
          id="hero-title"
          className="mt-6 font-display text-5xl motion-safe:animate-fade-up anim-delay-150 leading-none font-extrabold uppercase italic md:text-7xl lg:text-8xl"
        >
          Your weekend league <span className="text-lime">starts here</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg motion-safe:animate-fade-up anim-delay-300 text-chalk/90 md:text-xl">
          Build your team of 5 to 10 friends, pick your match days and play every weekend. Casual
          for fun, or competitive for the trophy.
        </p>

        {/* Buttons: stacked on mobile, side by side from sm: (640px) up */}
        <div className="mt-10 flex w-full motion-safe:animate-fade-up anim-delay-450 flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Button href="#formats" size="lg">
            Register your team ⚽
          </Button>
          <Button href="#how-it-works" variant="outline" size="lg">
            How it works
          </Button>
        </div>
      </div>
    </section>
  );
}
