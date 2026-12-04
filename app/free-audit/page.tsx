import type { Metadata } from "next";
import { AuditTrigger } from "@/components/AuditTrigger";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  CheckList,
  Eyebrow,
  NumberedRows,
  PageHero,
  Section,
  SplitSection,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";
import { faqPageJsonLd, type FaqItem } from "@/lib/faqs";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free website & SEO audit",
  description:
    "Claim a free written audit of your site’s speed, technical SEO and structure — with the highest-impact fixes listed first. No obligation.",
  alternates: { canonical: "/free-audit" },
  openGraph: {
    title: "Free website & SEO audit · Anvilry Labs",
    description:
      "A short written review of speed, SEO and structure. Highest-impact fixes first. No obligation.",
    url: absoluteUrl("/free-audit"),
  },
};

const includes = [
  "Speed and Core Web Vitals snapshot",
  "Technical SEO and indexability checks",
  "Structure and on-page priorities",
  "Highest-impact fixes listed first",
  "Reply within one working day",
];

const faqs: FaqItem[] = [
  {
    q: "What does the free audit include?",
    a: "A written review of speed, technical SEO and structure, with the highest-impact fixes listed first.",
  },
  {
    q: "Is there an obligation to hire you?",
    a: "No. The audit stands alone. If you want help implementing fixes, we quote that separately.",
  },
  {
    q: "How fast do you reply?",
    a: "Within one working day with a clear next step.",
  },
  {
    q: "What do you need from me?",
    a: "Your website URL, a work email, and what matters most — enquiries, speed, rankings or a new build.",
  },
];

const steps = [
  {
    title: "Share your site",
    body: "Your URL, a work email and what matters most: enquiries, speed, rankings or a new build.",
  },
  {
    title: "We review it",
    body: "Speed, technical SEO and structure, checked by a person, not just a scanner.",
  },
  {
    title: "You get it in writing",
    body: "A short report with the highest-impact fixes first, within one working day.",
  },
];

export default function FreeAuditPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(faqs)} />

      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Free audit" },
        ]}
        eyebrow="Free audit"
        title="Find out what is holding your site back."
        highlight="holding your site back."
        lead="A short, written review of your site’s speed, SEO and structure — with the highest-impact fixes first. No obligation."
        actions={
          <>
            <AuditTrigger location="free_audit_hero" className={btnPrimary}>
              Claim my free audit
            </AuditTrigger>
            <ConsultationTrigger location="free_audit_hero" className={btnSecondary}>
              Book a free consultation
            </ConsultationTrigger>
          </>
        }
        aside={
          <div className="surface-card rounded-2xl p-7">
            <Eyebrow>What you get</Eyebrow>
            <div className="mt-4">
              <CheckList items={includes} columns={1} />
            </div>
          </div>
        }
      />

      <SplitSection
        eyebrow="How it works"
        title="Three steps. No sales script."
        body="For new enquiries from businesses that want qualified traffic, not vanity metrics."
        action={
          <AuditTrigger location="free_audit_steps" className={btnPrimary}>
            Claim my free audit
          </AuditTrigger>
        }
      >
        <NumberedRows items={steps} variant="steps" />
      </SplitSection>

      <SplitSection
        eyebrow="FAQ"
        title="Questions, answered."
        className="border-y border-line bg-forge-plane"
      >
        <Reveal delayMs={80}>
          <Faq items={faqs} />
        </Reveal>
      </SplitSection>

      <Section>
        <Reveal>
          <ServiceCta
            title="Rather start with a call?"
            body="Book a free consultation, or claim the written audit."
            location="free_audit_cta"
          />
        </Reveal>
      </Section>
    </>
  );
}
