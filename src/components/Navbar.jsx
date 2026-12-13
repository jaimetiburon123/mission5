import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Button from "./ui/Button";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#formats", label: "Formats" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    // sticky top-0: the bar stays at the top while scrolling
    <header className="sticky top-0 z-10 bg-pitch-900/95 text-chalk backdrop-blur dark:border-b-2 dark:border-pitch-800 dark:bg-pitch-950/95">
      {/* Flexbox: ONE row, logo on the left and links on the right */}
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-gutter py-3"
      >
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-lime"
        >
          <Logo />
        </a>

        {/* Hidden on mobile, shown as a row from md: (768px) up */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-medium text-chalk/90 underline-offset-4 transition hover:text-lime hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-lime"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme button + main button, side by side (Flexbox) */}
        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />
          <Button href="#formats" size="sm" className="md:px-5 md:text-base">
            {/* Short text on small phones, full text from sm: (640px) */}
            <span className="sm:hidden">Join</span>
            <span className="hidden sm:inline">Join the league</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}
