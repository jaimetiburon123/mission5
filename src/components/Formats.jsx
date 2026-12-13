import { FORMATS } from "../data/content";
import SectionHeading from "./SectionHeading";
import FormatCard from "./FormatCard";

export default function Formats() {
  return (
    <section
      id="formats"
      aria-labelledby="formats-title"
      className="scroll-mt-16 px-gutter py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="formats-title" label="Formats" title="Choose how you play">
          Two ways to join the league. Same pitch, same weekends, different ambition.
        </SectionHeading>

        {/* GRID: 1 column on mobile, 2 side by side from md: */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {FORMATS.map((format) => (
            <FormatCard key={format.id} {...format} />
          ))}
        </div>
      </div>
    </section>
  );
}
