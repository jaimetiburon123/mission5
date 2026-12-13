import Logo from "./Logo";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#formats", label: "Formats" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    // sticky top-0: the bar stays at the top while scrolling
    <header className="sticky top-0 z-10 bg-pitch-900/95 text-chalk backdrop-blur">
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

        <a
          href="#formats"
          className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-pitch-950 transition hover:bg-lime-dark focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-chalk md:px-5 md:text-base"
        >
          Join the league
        </a>
      </nav>
    </header>
  );
}
