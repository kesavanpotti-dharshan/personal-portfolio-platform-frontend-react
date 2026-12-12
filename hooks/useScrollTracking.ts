import { useEffect, useState } from "react";

export const SECTIONS = [
  "top",
  "impact",
  "leadership",
  "work",
  "experience",
  "credentials",
  "contact",
] as const;

export function useScrollTracking() {
  const [activeSection, setActiveSection] = useState<string>("top");

  useEffect(() => {
    const handleScroll = () => {
      const current = SECTIONS.find((section) => {
        const rect = document.getElementById(section)?.getBoundingClientRect();
        return rect ? rect.top <= 150 && rect.bottom >= 150 : false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" },
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return { activeSection };
}
