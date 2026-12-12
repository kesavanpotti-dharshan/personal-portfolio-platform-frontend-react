import React from "react";
import { METRICS } from "../data";

const ImpactSection: React.FC = () => (
  <section
    id="impact"
    className="mx-auto max-w-[1200px] px-6 sm:px-8 py-24 flex flex-col gap-10"
  >
    <h2 className="font-serif font-medium text-4xl sm:text-[40px] leading-tight">
      Scope and outcomes
    </h2>
    <div className="reveal grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-px bg-line border border-line rounded-lg overflow-hidden">
      {METRICS.map((metric) => (
        <div key={metric.label} className="bg-ground p-7 flex flex-col gap-2">
          <span className="font-serif text-5xl font-medium text-accent">
            {metric.value}
          </span>
          <span className="text-[15px] leading-normal text-body">
            {metric.label}
          </span>
        </div>
      ))}
    </div>
  </section>
);

export default ImpactSection;
