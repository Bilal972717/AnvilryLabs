import Link from "next/link";
import { AuditTrigger } from "@/components/AuditTrigger";
import { Check, ChevronRight } from "lucide-react";
import { ProcessStages } from "@/components/ProcessStages";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  CardAccent,
  CardNumber,
  cardBase,
  CheckList,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Process",
  description:
    "The Anvilry Labs process: six stages, written scope, working demos every milestone, and a clean handover.",
  path: "/process",
});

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
        crumbs={[{ label: "Home", href: "/" }, { label: "Process" }]}
        variant="dark"
        image="/hero-lab.jpg"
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

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage, i) => (
            <Reveal
              key={stage.n}
              delayMs={Math.min(i * 60, 240)}
              className={cardBase}
            >
              <li className="flex flex-1 flex-col">
                <div className="relative flex-1 p-7">
                  <CardNumber n={i + 1} />
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-steel">
                    Stage {stage.n}
                  </p>
                  <h3 className="mt-3 pr-14 font-display text-2xl font-bold tracking-tight text-heading">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-steel">
                    {stage.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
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
                <div className="relative border-t border-line bg-heat/5 p-7">
                  <CardAccent />
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-heat-deep">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-heat text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    What you see
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-ink-soft">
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
