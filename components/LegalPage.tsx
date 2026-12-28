import type { ReactNode } from "react";
import { PageHero, Section } from "@/components/site/kit";

export type LegalSection = {
  id?: string;
  heading: string;
  body: ReactNode[];
};

/** Shared layout for /privacy and /terms: hero, then numbered prose sections. */
export function LegalPage({
  title,
  lead,
  updated,
  crumb,
  sections,
}: {
  title: string;
  lead: string;
  updated: string;
  crumb: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        promises={false}
        crumbs={[{ label: "Home", href: "/" }, { label: crumb }]}
        eyebrow={`Last updated ${updated}`}
        title={title}
        lead={lead}
      />
      <Section>
        <div className="max-w-3xl">
          {sections.map((section, i) => (
            <section
              key={section.heading}
              id={section.id}
              className="scroll-mt-40 border-t border-line py-8 first:border-t-0 first:pt-0"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-heading">
                <span className="mr-3 font-mono text-sm text-heat">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-soft">
                {section.body.map((paragraph, j) => (
                  <div key={j}>{paragraph}</div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
