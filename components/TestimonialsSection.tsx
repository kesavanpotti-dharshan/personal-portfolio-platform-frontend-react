import React from "react";
import { TESTIMONIALS } from "../data";

const TestimonialsSection: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mx-auto max-w-[1200px] px-6 sm:px-8 py-24 flex flex-col gap-10"
    >
      <h2
        id="testimonials-heading"
        className="font-serif font-medium text-4xl sm:text-[40px] leading-tight"
      >
        What colleagues say
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-8">
        {TESTIMONIALS.map((t) => (
          <figure
            key={t.name}
            className="reveal flex flex-col gap-5 p-8 bg-surface border border-line rounded-lg"
          >
            <blockquote className="font-serif text-[21px] leading-normal">
              “{t.quote}”
            </blockquote>
            <figcaption className="text-[15px] text-muted">
              <strong className="text-ink">{t.name}</strong> · {t.title},{" "}
              {t.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
