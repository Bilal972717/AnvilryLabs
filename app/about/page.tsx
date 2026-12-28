import Link from "next/link";
import { FlaskConical, Hammer, PenTool } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  Eyebrow,
  IconPanel,
  NumberedRows,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  TextLink,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Anvilry Labs, a web, app and custom software agency: craftsperson care, engineer rigor, and software built to hold up then made easy to find.",
  path: "/about",
});


const nameParts = [
  {
    icon: Hammer,
    title: "Anvil",
    body: "Where raw material is shaped under pressure into something precise and lasting.",
  },
  {
    icon: PenTool,
    title: "-ry",
    body: "The old language of trades: joinery, masonry, pottery. The craft of making something well.",
  },
  {
    icon: FlaskConical,
    title: "Labs",
    body: "The method. We test, measure and refine until we are sure.",
  },
];

const principles = [
  { title: "Solve the real problem", body: "We ask before we build." },
  { title: "Build it to last", body: "Maintainable code, documented decisions." },
  { title: "No surprises", body: "Bad news early, with options." },
  { title: "Proof over promises", body: "Demos and metrics." },
  { title: "Leave it better", body: "Clean handover, never trapped." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        variant="split"
        image="/hero-lab.jpg"
        chips={[
          { label: "Built to", value: "Hold up" },
          { label: "Tested", value: "Until it holds" },
        ]}
        eyebrow="About"
        title="Raw material, shaped properly."
        highlight="shaped properly."
        lead="An anvil gives the work something solid to be shaped against, until what leaves the forge is stronger than what went in."
        actions={
          <>
            <Link href="/contact" className={btnPrimary}>
              Talk to us
            </Link>
            <Link href="/process" className={btnSecondary}>
              See how we work
            </Link>
          </>
        }
      />

      <Section>
        <SectionHeader
          eyebrow="The name"
          title="Anvil. Ry. Labs."
          aside="Three words, one idea: careful craft, tested until it holds."
        />
        <div className="mt-10">
          <IconPanel items={nameParts} columns={3} variant="minimal" />
        </div>
      </Section>

      <Section className="border-y border-line bg-forge-plane">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="border-l-2 border-heat pl-6 sm:pl-8">
            <Eyebrow>Mission</Eyebrow>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-heading sm:text-3xl">
              To build digital products that work properly, are delivered
              without drama, and perform in the real world.
            </p>
          </Reveal>
          <Reveal delayMs={80} className="border-l-2 border-line pl-6 sm:pl-8">
            <Eyebrow>Vision</Eyebrow>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-heading sm:text-3xl">
              To be the agency clients return to, and recommend, because the
              work held up and the experience was calm.
            </p>
          </Reveal>
        </div>
      </Section>

      <SplitSection
        eyebrow="Principles"
        title="How we work."
        body="Five rules we hold ourselves to on every project, big or small."
        action={<TextLink href="/process">See the full process</TextLink>}
      >
        <NumberedRows items={principles} variant="rows" />
      </SplitSection>

      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <ServiceCta
            title="Let’s build something that lasts."
            body="Tell us what you’re building, or claim a written audit of what you already have."
            location="about_cta"
          />
        </Reveal>
      </Section>
    </>
  );
}
