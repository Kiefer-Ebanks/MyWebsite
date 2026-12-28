import Link from "next/link";

const LINKS = [
  ["Projects", "/#projects"],
  ["Experience", "/#experience"],
  ["Resume", "/#resume"],
  ["Creative", "/#creative"],
  ["Contact", "/#contact"],
];

export function Header() {
  return (
    <header className="header">
      <a href="#main" className="button skip-link">
        Skip to content
      </a>
      <Link href="/" className="header-name">
        Kiefer Ebanks
      </Link>
      <nav aria-label="Main">
        {LINKS.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
