import React from "react";
import { ORGANIZATIONS } from "../data";

const OrganizationsStrip: React.FC = () => (
  <section aria-label="Organizations" className="border-y border-line">
    <div className="mx-auto max-w-[1200px] px-6 sm:px-8 py-7 flex flex-wrap items-center justify-between gap-x-12 gap-y-4">
      <span className="text-[13px] uppercase tracking-[0.06em] text-muted">
        Delivered for
      </span>
      {ORGANIZATIONS.map((org) => (
        <span key={org} className="font-serif text-[22px] font-semibold text-body">
          {org}
        </span>
      ))}
    </div>
  </section>
);

export default OrganizationsStrip;
