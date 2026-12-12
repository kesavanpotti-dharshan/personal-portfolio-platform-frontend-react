import React from "react";
import { PERSONAL_INFO } from "../data";

const Footer: React.FC = () => (
  <footer className="bg-night text-night-muted">
    <div className="mx-auto max-w-[1200px] px-6 sm:px-8 pt-6 pb-10 border-t border-night-line flex flex-wrap justify-between gap-x-8 gap-y-3 text-sm">
      <span>
        © {new Date().getFullYear()} {PERSONAL_INFO.name}
      </span>
      <span className="flex gap-6">
        <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-night-ink hover:text-gold">
          LinkedIn
        </a>
        <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer" className="text-night-ink hover:text-gold">
          GitHub
        </a>
      </span>
    </div>
  </footer>
);

export default Footer;
