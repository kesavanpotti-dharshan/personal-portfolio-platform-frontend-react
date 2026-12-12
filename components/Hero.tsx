import React from "react";
import { PERSONAL_INFO } from "../data";

const Hero: React.FC = () => {
  const facts = [
    { label: "Based in", value: PERSONAL_INFO.location },
    { label: "Open to", value: PERSONAL_INFO.openTo },
    { label: "Domains", value: PERSONAL_INFO.domains },
  ];

  return (
    <header
      id="top"
      className="mx-auto max-w-[1200px] px-6 sm:px-8 pt-36 pb-18 sm:pt-40 flex flex-wrap items-center gap-14"
    >
      <div className="flex-[999_1_560px] min-w-0 flex flex-col gap-7">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-accent">
          Open to Director &amp; Engineering Manager roles
        </p>
        <h1 className="font-serif font-medium text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] tracking-[-0.015em] max-w-[760px] text-balance">
          I lead engineering teams that modernize regulated financial
          platforms — without putting the business at risk.
        </h1>
        <p className="text-lg sm:text-[19px] leading-relaxed text-body max-w-[640px]">
          14 years across Northwestern Mutual, U.S. Bank and West Bend
          Insurance. I turn legacy estates into cloud-native platforms, set
          architecture standards teams actually adopt, and grow engineers into
          technical leads.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="bg-ink text-ground font-semibold px-6 py-4 rounded-md hover:bg-accent transition-colors"
          >
            {PERSONAL_INFO.bookingUrl
              ? "Schedule a 30-minute call"
              : "Start a conversation"}
          </a>
          <a
            href={PERSONAL_INFO.resumeUrl}
            download
            className="border border-ink font-semibold px-6 py-[15px] rounded-md hover:border-accent hover:text-accent transition-colors"
          >
            Download résumé
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold px-2 py-[15px] underline underline-offset-4 hover:text-accent"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <aside className="flex-[1_1_320px] flex flex-col gap-4">
        {PERSONAL_INFO.headshotUrl && (
          <img
            src={PERSONAL_INFO.headshotUrl}
            alt={`Portrait of ${PERSONAL_INFO.name}`}
            width={800}
            height={1000}
            fetchPriority="high"
            className="w-full aspect-[4/5] object-cover object-[50%_20%] rounded-lg bg-placeholder"
          />
        )}
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-sm border-t border-line pt-4">
          {facts.map((fact) => (
            <React.Fragment key={fact.label}>
              <dt className="text-muted">{fact.label}</dt>
              <dd className="font-semibold">{fact.value}</dd>
            </React.Fragment>
          ))}
        </dl>
      </aside>
    </header>
  );
};

export default Hero;
