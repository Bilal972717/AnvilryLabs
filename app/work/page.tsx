import type { Metadata } from "next";
import Link from "next/link";
import { FileText, KeyRound, MonitorPlay } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  IconPanel,
  NumberedRows,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";

export const metadata: Metadata = {
  title: "Work",
  description:
    "How Anvilry Labs presents proof: problem, approach, result and handover. Selected work available on a call.",
  alternates: { canonical: "/work" },
};

const format = [
  {
    title: "The problem",
    body: "What the client needed, in plain terms.",
  },
  {
    title: "The approach",
    body: "Decisions made and why.",
  },
  {
    title: "The result",
    body: "Measured outcomes: speed, traffic, conversions.",
  },
  {
    title: "The handover",
    body: "What the client owns and can run.",
  },
];

const signals = [
  {
    icon: MonitorPlay,
    title: "Working demos every milestone",
    body: "You see progress you can click — not slide decks that age out.",
  },
  {
    icon: FileText,
    title: "Written scope before production",
    body: "Timeline, risks and success measures agreed before a line of shippable code.",
  },
  {
    icon: KeyRound,
    title: "You own the code",
    body: "Full handover of assets, documentation and access. No lock-in.",
  },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        variant="dark"
        image="/hero-dev-poster.jpg"
        eyebrow="Work"
        title="Proof over promises."
        highlight="promises."
        lead="Public case studies are in preparation. Until they ship, we share selected work on a call — same format every time: problem, approach, result, handover."
        actions={
          <>
            <Link href="/contact" className={btnPrimary}>
              Ask for selected work
            </Link>
            <Link href="/process" className={btnSecondary}>
              See how we work
            </Link>
          </>
        }
      />

      <Section>
        <SectionHeader
          eyebrow="What you get"
          title="Proof you can click."
          aside="Every project, whatever the size, comes with the same three guarantees."
        />
        <div className="mt-10">
          <IconPanel items={signals} columns={3} />
        </div>
      </Section>

      <SplitSection
        eyebrow="Format"
        title="How we tell it."
        body="Every case study follows the same four beats, so you can compare like with like."
        className="border-y border-line bg-forge-plane"
      >
        <NumberedRows items={format} />
      </SplitSection>

      <Section>
        <Reveal>
          <ServiceCta
            title="Want to see the work?"
            body="Book a call and we’ll walk you through selected projects in the same format."
            location="work_cta"
          />
        </Reveal>
      </Section>
    </>
  );
}
