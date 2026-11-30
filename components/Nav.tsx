import Link from "next/link";
import { site } from "@/content/site";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <Link href="/" className="font-mono text-sm font-semibold text-fg hover:text-accent">
          {site.name.toLowerCase().replace(" ", ".")}
        </Link>
        <ul className="flex gap-5 text-sm text-muted">
          {links.map((l) => (
            <li key={l.href} className={l.label === "Skills" ? "hidden sm:block" : ""}>
              <Link href={l.href} className="transition-colors hover:text-fg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
