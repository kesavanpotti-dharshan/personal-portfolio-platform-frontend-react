import React from "react";
import { EXPERIENCES, PERSONAL_INFO } from "../data";

const ExperienceSection: React.FC = () => (
  <section id="experience" className="bg-sunken">
    <div className="mx-auto max-w-[1200px] px-6 sm:px-8 py-24 flex flex-col gap-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-serif font-medium text-4xl sm:text-[40px] leading-tight">
          Career
        </h2>
        <a
          href={PERSONAL_INFO.resumeUrl}
          download
          className="font-semibold underline underline-offset-4 hover:text-accent"
        >
          Full history in the résumé ↗
        </a>
      </div>
      <ol>
        {EXPERIENCES.map((exp) => (
          <li
            key={exp.id}
            className="flex flex-wrap gap-x-8 gap-y-1.5 border-t border-line py-5"
          >
            <span className="flex-[0_0_200px] text-[15px] text-muted tabular-nums">
              {exp.period}
            </span>
            <div className="flex-[1_1_520px] flex flex-col gap-1.5">
              <span className="text-lg font-semibold">
                {exp.role} · {exp.company}
              </span>
              <span className="leading-relaxed text-body">{exp.scope}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default ExperienceSection;
