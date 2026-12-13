import { FAQS } from "../data/content";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 px-gutter py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading id="faq-title" label="FAQ" title="Questions?">
          Everything captains usually ask before joining.
        </SectionHeading>

        {/* Flexbox in a column: one question under another */}
        <div className="mt-12 flex flex-col gap-4">
          {FAQS.map((faq, index) => (
            // <details>: native open/close, works with keyboard and screen readers.
            // "group" lets the + icon react when the details is open (group-open:)
            <details
              key={faq.question}
              open={index === 0}
              className="group rounded-card border-2 border-pitch-100 bg-white transition open:border-pitch-500 dark:border-pitch-800 dark:bg-pitch-900 dark:open:border-lime"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card p-5 font-display text-xl font-extrabold text-pitch-900 uppercase focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-pitch-500 md:text-2xl dark:text-chalk dark:focus-visible:ring-lime">
                {faq.question}
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-pitch-100 font-sans text-xl text-pitch-800 transition duration-300 group-open:rotate-45 group-open:bg-lime group-open:text-pitch-950 dark:bg-pitch-800 dark:text-chalk"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-pitch-800 dark:text-pitch-100">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
