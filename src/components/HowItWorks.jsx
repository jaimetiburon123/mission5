import { STEPS } from "../data/content";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="scroll-mt-16 bg-pitch-900 px-gutter py-20 text-chalk md:py-28 dark:border-y-2 dark:border-pitch-800 dark:bg-pitch-950"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-widest text-lime uppercase">3 steps</p>
          <h2
            id="how-title"
            className="mt-2 font-display text-4xl font-extrabold uppercase italic md:text-5xl"
          >
            How it works
          </h2>
        </div>

        {/* FLEXBOX: one single line of steps.
            A column on mobile, a row from md: (768px) up. flex-1 = equal widths */}
        <ol className="mt-12 flex flex-col gap-8 md:flex-row md:gap-6">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-1 gap-5 rounded-card border-2 border-pitch-700 bg-pitch-800 p-6 md:flex-col dark:border-pitch-800 dark:bg-pitch-900"
            >
              <span
                className="w-12 shrink-0 font-display text-7xl leading-none font-extrabold text-lime italic"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase">
                  <span className="sr-only">Step {step.number}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-chalk/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
