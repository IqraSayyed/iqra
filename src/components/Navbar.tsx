import { Link, useLocation } from "react-router-dom";
import { Star } from "./Star";

const links = [
  { href: "/", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export interface SectionLink {
  id: string;
  label: string;
}

interface NavbarProps {
  sections?: SectionLink[];
  active?: string;
  onSectionClick?: (id: string) => void;
}

export function Navbar({
  sections = [],
  active,
  onSectionClick,
}: NavbarProps) {
  const { pathname } = useLocation();

  return (
    <>
      <nav
        aria-label="Primary"
        className="lg:hidden sticky top-0 z-50 flex h-[44px] items-center bg-[hsl(30,25%,95%)] border-b border-[hsl(30,15%,88%)]"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-6 px-4">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`font-sans text-[0.75rem] tracking-wide transition-colors ${
                pathname === link.href
                  ? "text-[hsl(30,10%,15%)]"
                  : "text-[hsl(30,10%,50%)] hover:text-[hsl(30,10%,15%)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <nav
        aria-label="Site pages"
        className="hidden lg:flex fixed left-8 top-24 z-50 flex-col items-start gap-1"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            className={`block py-1 font-sans text-[0.75rem] uppercase tracking-[0.16em] transition-colors ${
              pathname === link.href
                ? "text-[hsl(30,10%,15%)]"
                : "text-[hsl(30,10%,50%)] hover:text-[hsl(30,10%,15%)]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {sections.length > 0 && (
        <nav
          aria-label="Page sections"
          className="hidden lg:block sticky top-0 z-50 border-b border-[hsl(30,15%,88%)] bg-[hsl(30,25%,95%)]/85 backdrop-blur"
        >
          <ul className="mx-auto flex h-[44px] max-w-6xl items-center justify-center gap-5 overflow-x-auto px-4">
            {sections.map((section) => (
              <li key={section.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => onSectionClick?.(section.id)}
                  className="group flex items-center gap-2 text-left"
                >
                  <Star
                    active={active === section.id}
                    className="text-[0.5rem] group-hover:text-[hsl(42,70%,50%)]"
                  />
                  <span
                    className={`font-sans text-[0.75rem] transition-colors ${
                      active === section.id
                        ? "text-[hsl(30,10%,15%)]"
                        : "text-[hsl(30,10%,50%)] group-hover:text-[hsl(42,70%,45%)]"
                    }`}
                  >
                    {section.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
