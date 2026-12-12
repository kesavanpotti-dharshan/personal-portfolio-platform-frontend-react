import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { PERSONAL_INFO } from "../data";

const NAV_ITEMS = [
  { label: "Impact", id: "impact" },
  { label: "Leadership", id: "leadership" },
  { label: "Case studies", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Credentials", id: "credentials" },
  { label: "Contact", id: "contact" },
];

interface NavProps {
  activeSection: string;
}

const Nav: React.FC<NavProps> = ({ activeSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const linkClass = (id: string) =>
    `py-3 text-[15px] font-medium border-b-2 transition-colors ${
      activeSection === id
        ? "border-accent text-ink"
        : "border-transparent text-body hover:text-accent"
    }`;

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-ground/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 flex items-center justify-between gap-8 h-[72px]">
        <a href="#top" className="flex flex-col gap-0.5 no-underline">
          <span className="font-serif text-xl font-semibold text-ink">
            {PERSONAL_INFO.name}
          </span>
          <span className="text-xs tracking-wide text-muted">
            {PERSONAL_INFO.headline}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={linkClass(item.id)}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download
            className="hidden sm:inline-block py-3 px-1 text-[15px] font-semibold text-ink hover:text-accent"
          >
            Résumé (PDF)
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-block bg-ink text-ground text-[15px] font-semibold px-5 py-3 rounded-md hover:bg-accent transition-colors"
          >
            Start a conversation
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-md text-ink hover:bg-sunken"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-line bg-ground px-6 py-3 flex flex-col">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className={linkClass(item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={PERSONAL_INFO.resumeUrl}
            download
            className="py-3 text-[15px] font-semibold text-ink sm:hidden"
          >
            Résumé (PDF)
          </a>
        </div>
      )}
    </nav>
  );
};

export default Nav;
