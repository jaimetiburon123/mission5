import Logo from "./Logo";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#formats", label: "Formats" },
  { href: "#faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="border-t-8 border-lime bg-pitch-950 px-gutter py-12 text-chalk">
      {/* Flexbox: stacked on mobile, logo and links in a row from md: */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <Logo />
          <p className="text-sm text-pitch-100">The weekend five-a-side league · Season 2027</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-medium text-chalk underline-offset-4 hover:text-lime hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-lime"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-pitch-800 pt-6 text-center text-sm text-pitch-100">
        Made for Web Development I · U-tad · Mission M5 “Pixel Perfect”
      </p>
    </footer>
  );
}
