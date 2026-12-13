// The 5 a-side logo: a "5" in a circle + "A-5IDE" (the S of "side" is a lime 5)
export default function Logo({ size = "md" }) {
  const sizes = {
    md: { wrap: "gap-2 text-3xl", circle: "size-10" },
    lg: { wrap: "gap-3 text-5xl", circle: "size-16" },
  };
  const s = sizes[size];

  return (
    <span className={`inline-flex items-center whitespace-nowrap font-display font-extrabold italic tracking-wide ${s.wrap}`}>
      <span
        className={`grid place-items-center rounded-full bg-chalk not-italic text-pitch-900 ${s.circle}`}
        aria-hidden="true"
      >
        5
      </span>
      <span aria-hidden="true">
        A-<span className="text-lime">5</span>IDE
      </span>
      <span className="sr-only">5 a-side</span>
    </span>
  );
}
