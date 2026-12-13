// One feature card. "group" lets the children react to the hover of the whole card
export default function FeatureCard({ icon, title, text }) {
  return (
    <article className="group rounded-card border-2 border-pitch-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-pitch-500 hover:shadow-lg dark:border-pitch-800 dark:bg-pitch-900 dark:shadow-none dark:hover:border-lime">
      <div
        className="grid size-14 place-items-center rounded-2xl bg-pitch-50 text-3xl transition duration-300 group-hover:bg-lime dark:bg-pitch-800"
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="mt-5 font-display text-2xl font-extrabold text-pitch-900 uppercase dark:text-chalk">
        {title}
      </h3>
      <p className="mt-2 text-pitch-800 dark:text-pitch-100">{text}</p>
    </article>
  );
}
