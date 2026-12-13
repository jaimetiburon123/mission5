import clsx from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge needs to know our own @theme tokens to resolve conflicts with them
// (e.g. so "rounded-full" correctly replaces our "rounded-card")
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["card"],
      spacing: ["gutter"],
    },
  },
});

// clsx builds the class string conditionally, twMerge removes conflicts
// (if "px-4" and "px-8" both arrive, only the last one stays)
export const cn = (...inputs) => twMerge(clsx(inputs));
