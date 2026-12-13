import { cn } from "../../lib/cn";

const VARIANTS = {
  lime: "bg-lime text-pitch-950",
  outline: "border-2 border-lime/60 bg-pitch-900/60 text-lime",
  soft: "bg-pitch-100 text-pitch-800 dark:bg-pitch-800 dark:text-pitch-100",
};

// Small rounded label ("Most popular", "Season 2027"…)
export default function Badge({ variant = "lime", className, children }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-4 py-1 text-sm font-bold tracking-wide uppercase",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
