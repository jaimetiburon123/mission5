import { FEATURES } from "../data/content";
import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";

export default function Features() {
  return (
    <section aria-labelledby="features-title" className="px-gutter py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="features-title" label="The league" title="Why play with us">
          Everything you need for a proper weekend league, without the hassle.
        </SectionHeading>

        {/* GRID: rows AND columns. 1 column on mobile, 2 from md:, 3 from lg: */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
