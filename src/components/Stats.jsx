import { STATS } from "../data/content";

export default function Stats() {
  return (
    <section aria-label="The league in numbers" className="px-gutter pt-16 md:pt-20">
      {/* GRID: 2 × 2 on mobile, 4 in a row from md: */}
      <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center rounded-card bg-pitch-100 px-4 py-6 text-center dark:bg-pitch-900"
          >
            {/* dt/dd: label and value; order-last puts the label under the number */}
            <dt className="order-last mt-1 text-sm font-semibold text-pitch-800 dark:text-pitch-100">
              {stat.label}
            </dt>
            <dd className="font-display text-5xl font-extrabold text-pitch-700 tabular-nums italic dark:text-lime">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
