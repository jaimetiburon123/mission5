export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-pitch-stripes border-b-8 border-chalk text-chalk dark:bg-pitch-stripes-night dark:border-pitch-800"
    >
      {/* Flexbox in a column: everything centred, one item under another */}
      <div className="mx-auto flex max-w-4xl flex-col items-center px-gutter py-20 text-center md:py-28 lg:py-36">
        <p className="rounded-full border-2 border-lime/60 bg-pitch-900/60 px-4 py-1 text-sm font-semibold tracking-wide text-lime uppercase">
          Season 2027 · Registrations open
        </p>

        {/* Mobile-first: text-5xl on phones, bigger from md: and lg: */}
        <h1
          id="hero-title"
          className="mt-6 font-display text-5xl leading-none font-extrabold uppercase italic md:text-7xl lg:text-8xl"
        >
          Your weekend league <span className="text-lime">starts here</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-chalk/90 md:text-xl">
          Build your team of 5 to 10 friends, pick your match days and play every weekend. Casual
          for fun, or competitive for the trophy.
        </p>

        {/* Buttons: stacked on mobile, side by side from sm: (640px) up */}
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <a
            href="#formats"
            className="rounded-full bg-lime px-8 py-4 text-lg font-bold text-pitch-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-lime-dark focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-chalk"
          >
            Register your team ⚽
          </a>
          <a
            href="#how-it-works"
            className="rounded-full border-2 border-chalk px-8 py-4 text-lg font-bold text-chalk transition hover:bg-chalk hover:text-pitch-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-lime"
          >
            How it works
          </a>
        </div>
      </div>
    </section>
  );
}
