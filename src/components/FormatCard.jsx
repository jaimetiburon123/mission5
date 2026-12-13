import { cn } from "../lib/cn";
import { REGISTER_URL } from "../lib/config";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

export default function FormatCard({ icon, name, price, tagline, features, featured }) {
  // With VITE_REGISTER_URL: open the registration app (Mission 4) in a new tab.
  // Without it: scroll to the FAQ, so there is never a broken link.
  const linkProps = REGISTER_URL
    ? { href: REGISTER_URL, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#faq" };

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-card border-2 bg-white p-8 transition duration-300",
        "border-pitch-100 dark:border-pitch-800 dark:bg-pitch-900",
        // The featured format stands out: lime border, shadow and a bit bigger from lg:
        featured && "border-lime shadow-xl lg:scale-105 dark:border-lime",
      )}
    >
      {featured && (
        <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 shadow-md">Most popular</Badge>
      )}

      <div className="flex items-center gap-3">
        <span className="text-4xl" aria-hidden="true">
          {icon}
        </span>
        <h3 className="font-display text-3xl font-extrabold text-pitch-900 uppercase italic dark:text-chalk">
          {name}
        </h3>
      </div>
      <p className="mt-2 text-pitch-800 dark:text-pitch-100">{tagline}</p>

      <p className="mt-6 flex items-baseline gap-2">
        <span className="font-display text-6xl font-extrabold text-pitch-900 tabular-nums dark:text-chalk">
          {price}
        </span>
        <span className="text-pitch-800 dark:text-pitch-100">per team / season</span>
      </p>

      {/* flex-1 pushes the button to the bottom, so both buttons line up */}
      <ul className="mt-6 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3 text-pitch-900 dark:text-chalk">
            <span className="font-bold text-pitch-600 dark:text-lime" aria-hidden="true">
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <Button
        {...linkProps}
        variant={featured ? "primary" : "dark"}
        size="lg"
        className="mt-8 w-full"
      >
        Register as {name}
        {REGISTER_URL && <span className="sr-only">(opens in a new tab)</span>}
      </Button>
    </article>
  );
}
