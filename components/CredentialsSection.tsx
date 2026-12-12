import React from "react";
import { ARTICLES, CERTIFICATIONS, EDUCATION } from "../data";

const subheadingClass =
  "text-sm font-semibold uppercase tracking-[0.08em] text-muted";

const CredentialsSection: React.FC = () => (
  <section id="credentials" className="border-t border-line">
    <div className="mx-auto max-w-[1200px] px-6 sm:px-8 py-24 flex flex-col gap-10">
      <h2 className="font-serif font-medium text-4xl sm:text-[40px] leading-tight">
        Credentials
      </h2>

      <div className="flex flex-wrap gap-x-14 gap-y-12">
        <div className="reveal flex-[2_1_520px] min-w-0 flex flex-col gap-4">
          <h3 className={subheadingClass}>Certifications</h3>
          <ul>
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.name}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-line py-4"
              >
                <span className="flex-[1_1_320px] flex flex-col gap-0.5">
                  <span className="text-lg font-semibold">{cert.name}</span>
                  <span className="text-[15px] text-muted">
                    {cert.issuer}
                    {cert.code && ` · ${cert.code}`}
                  </span>
                </span>
                <span className="text-[15px] text-muted tabular-nums">
                  {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal flex-[1_1_300px] flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h3 className={subheadingClass}>Education</h3>
            <div className="border-t border-line pt-4 flex flex-col gap-0.5">
              <span className="text-lg font-semibold">{EDUCATION.course}</span>
              <span className="text-[15px] text-muted">
                {EDUCATION.university}, {EDUCATION.location}
              </span>
              <span className="text-[15px] text-muted tabular-nums">
                {EDUCATION.year}
              </span>
            </div>
          </div>

          {ARTICLES.length > 0 && (
            <div className="flex flex-col gap-4">
              <h3 className={subheadingClass}>Writing</h3>
              <ul className="border-t border-line pt-2">
                {ARTICLES.map((article) => (
                  <li key={article.url}>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-2 font-semibold underline underline-offset-4 hover:text-accent"
                    >
                      {article.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  </section>
);

export default CredentialsSection;
