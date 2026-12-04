import type { Metadata } from "next";
import { FileText, KeyRound, MonitorPlay, UserRound } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  IconPanel,
  LinkCard,
  PageHero,
  Section,
  SectionHeader,
} from "@/components/site/kit";
import { industryPages } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry-focused website and software work from Anvilry Labs — ecommerce, SaaS, professional services, health and hospitality.",
  alternates: { canonical: "/industries" },
};

const standard = [
  {
    icon: UserRound,
    title: "Named contact",
    body: "One person owns your project from first reply to handover.",
  },
  {
    icon: FileText,
    title: "Written scope",
    body: "Timeline, risks and success measures agreed before build.",
  },
  {
    icon: MonitorPlay,
    title: "Milestone demos",
    body: "Working software you can click at every milestone.",
  },
  {
    icon: KeyRound,
    title: "You own it",
    body: "Code, assets, documentation and access handed over.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
        eyebrow="Industries"
        title="Built for how your sector actually works."
        highlight="actually works."
        lead="Same delivery standard — named contact, written scope, milestone demos — applied to the problems each industry hits most often."
      />

      <Section>
        <SectionHeader
          eyebrow="Sectors"
          title="Where we go deep."
          aside="Each page covers the common problems we see, how we approach them and the services that fit."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {industryPages.map((industry, index) => (
            <LinkCard
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              eyebrow={`${String(index + 1).padStart(2, "0")} / Industry`}
              title={industry.title}
              body={industry.intro}
              delayMs={index * 60}
            />
          ))}
        </div>
      </Section>

      <Section className="border-y border-line bg-forge-plane">
        <SectionHeader
          eyebrow="Every sector"
          title="One standard, everywhere."
          aside="The sector changes the problems. It never changes how we deliver."
        />
        <div className="mt-10">
          <IconPanel items={standard} variant="dark" />
        </div>
      </Section>

      <Section>
        <Reveal>
          <ServiceCta />
        </Reveal>
      </Section>
    </>
  );
}
