import Link from "next/link";
import { FileText, KeyRound, MonitorPlay } from "lucide-react";
import { InlineAuditForm } from "@/components/InlineAuditForm";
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
  cardBase,
} from "@/components/site/kit";
import { testimonials } from "@/lib/testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Shopify, WooCommerce and custom software work by Anvilry Labs: the problem, what we built and the measured result.",
  path: "/work",
});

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
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        variant="dark"
        image="/hero-dev-poster.jpg"
        eyebrow="Work"
        title="Proof over promises."
        highlight="promises."
        lead="We walk you through selected projects on a call, in the same format every time: the problem, our approach, the result and the handover."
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

      {testimonials.length > 0 ? (
        <Section className="border-y border-line bg-forge-plane">
          <SectionHeader eyebrow="What clients say" title="In their words." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delayMs={i * 40} className={`${cardBase} p-6`}>
                <blockquote>
                  <p className="text-sm leading-relaxed text-ink-soft">“{t.quote}”</p>
                  <footer className="mt-3 text-xs text-steel">
                    {t.name} · {t.meta}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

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
        body="Every project walkthrough follows the same four beats, so you can compare like with like."
        className="border-y border-line bg-forge-plane"
      >
        <NumberedRows items={format} />
      </SplitSection>

      <SplitSection
        eyebrow="Free audit"
        title="Want this format applied to your site?"
        body="Send your URL and get a written review of speed, SEO and structure, highest-impact fixes first."
      >
        <Reveal delayMs={80}>
          <InlineAuditForm location="work_page" />
        </Reveal>
      </SplitSection>

      <Section className="pt-0 sm:pt-0">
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
