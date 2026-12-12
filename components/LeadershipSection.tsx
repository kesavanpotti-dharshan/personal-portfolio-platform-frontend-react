import React from "react";
import { PRINCIPLES } from "../data";

const LeadershipSection: React.FC = () => (
  <section id="leadership" className="bg-night text-night-ink">
    <div className="mx-auto max-w-[1200px] px-6 sm:px-8 py-24 flex flex-col gap-12">
      <div className="flex flex-col gap-4 max-w-[720px]">
        <h2 className="font-serif font-medium text-4xl sm:text-[40px] leading-tight">
          How I lead
        </h2>
        <p className="text-lg leading-relaxed text-night-muted">
          Three commitments I bring to every team, each backed by something I
          have done.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-10">
        {PRINCIPLES.map((principle) => (
          <div
            key={principle.title}
            className="reveal flex flex-col gap-3.5 border-t-2 border-gold pt-6"
          >
            <h3 className="text-[21px] font-semibold">{principle.title}</h3>
            <p className="leading-relaxed text-night-body">{principle.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default LeadershipSection;
