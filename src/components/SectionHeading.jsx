// Reusable heading for every section: small label + big title + optional text
export default function SectionHeading({ id, label, title, children }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold tracking-widest text-pitch-600 uppercase">{label}</p>
      <h2
        id={id}
        className="mt-2 font-display text-4xl font-extrabold text-pitch-900 uppercase italic md:text-5xl"
      >
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-pitch-800">{children}</p>}
    </div>
  );
}
