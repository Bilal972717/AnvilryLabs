import { FileText, Layers, LifeBuoy, Plug } from "lucide-react";
import { TrackView } from "@/components/Analytics";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  IconPanel,
  LinkCard,
  NumberedRows,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  TextLink,
} from "@/components/site/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing guide",
  description:
    "How Anvilry Labs prices websites and software: fixed scope, written quotes, and what moves cost — without hidden fees.",
  path: "/pricing-guide",
});

const levers = [
  {
    icon: Layers,
    title: "Scope and uniqueness",
    body: "Unique workflows and custom UI cost more than tailored templates. That is the main split between Bespoke and Accelerated.",
  },
  {
    icon: Plug,
    title: "Integrations",
    body: "CRM, payments, bookings, membership and data migrations add engineering time — and should be listed in Blueprint.",
  },
  {
    icon: FileText,
    title: "Content readiness",
    body: "Missing copy, assets or decisions stretch calendars. Ready content keeps Accelerated launches in weeks.",
  },
  {
    icon: LifeBuoy,
    title: "Care after launch",
    body: "Hosting, updates, monitoring and SEO retainers are optional and quoted separately from the build.",
  },
];

const tracks = [
  {
    title: "Shopify & WooCommerce",
    body: "Store builds, migrations, speed and ecommerce SEO. Priced by catalogue size, integrations and how custom the theme is.",
    href: "/services/ecommerce",
  },
  {
    title: "Accelerated Builds",
    body: "Fastest path to a polished marketing site. Smaller investment, shorter timeline, template foundation tailored to your brand.",
    href: "/services/accelerated-builds",
  },
  {
    title: "Managed Platforms & CMS",
    body: "Editor-friendly sites with training. Build cost plus optional monthly care for hosting and updates.",
    href: "/services/managed-platforms",
  },
  {
    title: "Bespoke Builds",
    body: "Custom websites, apps and software. Higher investment, scoped to your process, with milestone demos and full ownership.",
    href: "/services/bespoke-builds",
  },
  {
    title: "Findability",
    body: "Audits, project SEO or retainers. Priced to the pages and outcomes in scope — start with a free written audit.",
    href: "/services/findability",
  },
];

const quoteSteps = [
  { title: "Share goals, constraints and must-have integrations." },
  { title: "We produce a Blueprint: scope, timeline, risks and named contact." },
  { title: "You get a fixed quote for that scope — changes quoted separately." },
  { title: "Build starts only after written agreement." },
];

export default function PricingGuidePage() {
  return (
    <>
      <TrackView event="pricing_guide_view" />
      <PageHero
        image="/hero-dev-poster.jpg"
        imagePosition="70% 50%"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Pricing guide" },
        ]}
        eyebrow="Pricing guide"
        title="Clear pricing. No hidden costs."
        lead="We quote fixed scope in writing before production. Changes are priced before they are built. Exact figures depend on your brief — this guide explains what moves the number and which track fits."
      />

      <Section>
        <SectionHeader
          eyebrow="Cost drivers"
          title="What moves the cost."
          aside="Four levers decide most of the number. Knowing them up front keeps quotes honest."
        />
        <div className="mt-10">
          <IconPanel items={levers} />
        </div>
      </Section>

      <Section className="border-y border-line bg-forge-plane">
        <SectionHeader
          eyebrow="Service tracks"
          title="Which track fits."
          aside={<TextLink href="/services">All services</TextLink>}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {tracks.map((item, i) => (
            <LinkCard
              key={item.title}
              href={item.href}
              eyebrow={`${String(i + 1).padStart(2, "0")} / Track`}
              title={item.title}
              body={item.body}
              delayMs={i * 60}
              className={i === 0 ? "md:col-span-2" : ""}
            />
          ))}
        </div>
      </Section>

      <SplitSection
        eyebrow="How a quote works"
        title="Fixed scope, in writing."
        body="For a number tied to your project, book a consultation or start from the website cost guide."
        action={
          <TextLink href="/journal/what-a-website-really-costs">
            Read the website cost guide
          </TextLink>
        }
      >
        <NumberedRows items={quoteSteps} compact variant="steps" />
      </SplitSection>

      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <ServiceCta
            title="Get a quote for your brief"
            body="Book a free consultation — we will map the right service line and tell you what drives cost for your scope."
            location="pricing_cta"
          />
        </Reveal>
      </Section>
    </>
  );
}
