import type { Metadata } from "next";
import Link from "next/link";
import { AuditTrigger } from "@/components/AuditTrigger";
import { ChevronRight } from "lucide-react";
import { ProcessStages } from "@/components/ProcessStages";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  CheckList,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";

export const metadata: Metadata = {
  title: "Process",
  description:
    "The Anvilry Labs process: six stages, written scope, working demos every milestone, and a clean handover.",
  alternates: { canonical: "/process" },
};

const stages = [
  {
    n: "01",
    title: "Brief",
    body: "We listen, ask the awkward questions and agree the real goal.",
    see: "A written goal and success measures.",
    marks: ["Goal in writing", "Audience named", "Constraints mapped"],
  },
  {
    n: "02",
    title: "Blueprint",
    body: "Scope, timeline, architecture and a fixed point of contact, in writing.",
    see: "Scope document, timeline and named contact.",
    marks: ["Scope locked", "Timeline agreed", "One named contact"],
  },
  {
    n: "03",
    title: "Forge",
    body: "Building in short cycles with a working demo at every milestone.",
    see: "A live demo each milestone, not slide decks.",
    marks: ["Milestone demos", "Done · Next · Risks", "No silent weeks"],
  },
  {
    n: "04",
    title: "Proof",
    body: "Testing, performance, security and accessibility checks.",
    see: "A shared report with evidence.",
    marks: ["Speed measured", "Access checked", "SEO scored"],
  },
  {
    n: "05",
    title: "Launch",
    body: "Planned release, redirects, SEO checks and monitoring.",
    see: "A launch plan and live monitoring.",
    marks: ["Redirects mapped", "Metadata checked", "Monitoring live"],
  },
  {
    n: "06",
    title: "Care",
    body: "Handover, documentation, training and post-launch support.",
    see: "Documentation, training and a support window.",
    marks: ["Docs delivered", "Team trained", "You own the code"],
  },
];

const commitments = [
  "One named point of contact for every project",
  "A regular update rhythm, agreed up front",
  "Working demos at each milestone",
  "No hidden costs: changes are quoted before they are built",
  "Full documentation and ownership of code and assets at handover",
  "A defined post-launch support window",
];

export default function ProcessPage() {
  return (
    <div className="bg-workshop">
      <PageHero
        eyebrow="Process"
        title="Six stages. No surprises."
        lead="The process is part of the brand. A working demo at every milestone — not a leap of faith."
        actions={
          <>
            <Link href="/contact" className={btnPrimary}>
              Start a project
            </Link>
            <AuditTrigger location="process_hero" className={btnSecondary}>
              Get my free audit
            </AuditTrigger>
          </>
        }
      />

      <Section className="border-b border-line bg-forge-plane">
        <SectionHeader
          eyebrow="Process reel"
          title="Watch a project take shape."
          aside="Six stages, each ending in something you can hold."
        />
        <Reveal delayMs={100} className="mt-10">
          <ProcessStages />
        </Reveal>
      </Section>

      {/* Forge path */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeader
          eyebrow="The forge path"
          title="What happens in each stage."
          aside="Every stage ends with something you can hold: a document, a demo or a live system."
        />

        <ol className="relative mt-14 space-y-0">
          <div
            aria-hidden="true"
            className="absolute left-[1.15rem] top-3 bottom-3 w-px bg-linear-to-b from-heat via-brass/40 to-white/10 sm:left-[1.35rem]"
          />

          {stages.map((stage, i) => (
            <Reveal key={stage.n} delayMs={Math.min(i * 40, 160)}>
              <li className="relative grid gap-6 py-10 pl-12 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] sm:gap-10 sm:pl-16 lg:gap-16">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-10 flex h-9 w-9 items-center justify-center rounded-full border border-heat/30 bg-panel font-mono text-[11px] text-heat-deep shadow-[0_0_0_6px_var(--paper)] sm:h-11 sm:w-11 sm:text-xs"
                >
                  {stage.n}
                </span>

                <div>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-heading sm:text-4xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-steel">
                    {stage.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {stage.marks.map((mark) => (
                      <li
                        key={mark}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft"
                      >
                        <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-heat" />
                        {mark}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative border-l border-line pl-5 sm:border-l-0 sm:border-t-0 sm:pl-0 sm:pt-1">
                  <div className="absolute inset-x-0 top-0 h-px heat-bar opacity-60 sm:left-0 sm:right-auto sm:top-0 sm:h-full sm:w-px" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-brass">
                    What you see
                  </p>
                  <p className="mt-3 font-display text-xl font-semibold leading-snug text-heading sm:text-2xl">
                    {stage.see}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Commitments */}
      <SplitSection
        eyebrow="Our commitments"
        title="What we hold ourselves to."
        body="Written into every Blueprint, so you can hold us to them too."
        className="border-y border-line bg-forge-plane"
      >
        <Reveal delayMs={80}>
          <CheckList items={commitments} columns={1} />
        </Reveal>
      </SplitSection>

      {/* Close */}
      <Section>
        <Reveal>
          <ServiceCta
            title="Ready to start at Brief?"
            body="Tell us what you’re building, or claim a free audit of what you already have."
            location="process_cta"
          />
        </Reveal>
      </Section>
    </div>
  );
}
