import Button from "./ui/Button";

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="px-gutter pb-20 md:pb-28">
      {/* Flexbox: column on mobile, text and button in a row from md: */}
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-card bg-lime px-6 py-12 text-center md:flex-row md:justify-between md:px-12 md:text-left">
        <div>
          <h2
            id="cta-title"
            className="font-display text-4xl font-extrabold text-pitch-950 uppercase italic md:text-5xl"
          >
            Ready to kick off?
          </h2>
          <p className="mt-2 text-lg font-medium text-pitch-900">
            Only 8 spots this season. Get your squad in before they're gone.
          </p>
        </div>
        <Button href="#formats" variant="dark" size="lg" className="focus-visible:ring-pitch-900">
          Register your team ⚽
        </Button>
      </div>
    </section>
  );
}
