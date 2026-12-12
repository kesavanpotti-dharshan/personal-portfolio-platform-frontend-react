import React from "react";
import { CASE_STUDIES } from "../data";

const CaseStudiesSection: React.FC = () => (
  <section
    id="work"
    className="mx-auto max-w-[1200px] px-6 sm:px-8 py-24 flex flex-col gap-10"
  >
    <h2 className="font-serif font-medium text-4xl sm:text-[40px] leading-tight">
      Selected case studies
    </h2>
    {CASE_STUDIES.map((study) => (
      <article
        key={study.id}
        className="reveal flex flex-wrap gap-x-14 gap-y-6 border-t border-line pt-8"
      >
        <div className="flex-[1_1_280px] flex flex-col gap-2">
          <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-accent">
            {study.org}
          </span>
          <h3 className="font-serif text-[26px] font-semibold leading-tight">
            {study.title}
          </h3>
        </div>
        <dl className="flex-[2_1_480px] grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-x-6 gap-y-1 sm:gap-y-3.5 leading-relaxed">
          <dt className="font-semibold text-muted">Challenge</dt>
          <dd className="mb-3 sm:mb-0">{study.challenge}</dd>
          <dt className="font-semibold text-muted">My role</dt>
          <dd className="mb-3 sm:mb-0">{study.role}</dd>
          <dt className="font-semibold text-muted">Outcome</dt>
          <dd className="font-semibold">{study.outcome}</dd>
        </dl>
      </article>
    ))}
  </section>
);

export default CaseStudiesSection;
