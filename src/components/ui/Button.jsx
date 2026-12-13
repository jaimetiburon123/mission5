import { cn } from "../../lib/cn";

// Complete classes per variant/size (Tailwind must see them whole: no bg-${color})
const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition duration-200 focus-visible:outline-hidden focus-visible:ring-4";

const VARIANTS = {
  primary: "bg-lime text-pitch-950 shadow-lg hover:-translate-y-0.5 hover:bg-lime-dark focus-visible:ring-chalk",
  outline: "border-2 border-chalk text-chalk hover:bg-chalk hover:text-pitch-900 focus-visible:ring-lime",
  dark: "bg-pitch-800 text-chalk hover:bg-pitch-900 focus-visible:ring-lime dark:bg-pitch-700 dark:hover:bg-pitch-600",
};

const SIZES = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

// A link if it has href (navigation), a real <button> otherwise (actions)
export default function Button({ href, variant = "primary", size = "md", className, children, ...props }) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
