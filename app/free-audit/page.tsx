import { AuditTrigger } from "@/components/AuditTrigger";
import { BookingEmbed } from "@/components/BookingEmbed";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Faq } from "@/components/Faq";
import { InlineAuditForm } from "@/components/InlineAuditForm";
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
} from "@/components/site/kit";
import { faqPageJsonLd, type FaqItem } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Free website & SEO audit",
  description:
    "Claim a free written audit of your site’s speed, technical SEO and structure — with the highest-impact fixes listed first. No obligation.",
  path: "/free-audit",
});

const includes = [
  "Speed and Core Web Vitals snapshot",
  "Technical SEO and indexability checks",
  "Structure and on-page priorities",
  "Highest-impact fixes listed first",
  "Written audit within 2 working days",
  "Optional 20-minute walkthrough call",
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
    q: "When will I get the audit?",
    a: "Within 2 working days of your request. We confirm receipt straight away and reply to questions within one working day.",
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
    body: "A short report with the highest-impact fixes first, within 2 working days.",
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
        lead="A short, written review of your site’s speed, SEO and structure — with the highest-impact fixes first, delivered within 2 working days. No obligation."
        actions={
          <div className="w-full">
            <InlineAuditForm location="free_audit_hero" />
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-steel">
              <span>Rather talk first?</span>
              <ConsultationTrigger
                location="free_audit_hero"
                className="font-semibold text-brass underline decoration-heat/60 underline-offset-4 hover:text-ink"
              >
                Book a free consultation
              </ConsultationTrigger>
            </div>
          </div>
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
        body="Built for Shopify, WooCommerce and service businesses that want qualified traffic, not vanity metrics."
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
          <BookingEmbed />
        </Reveal>
        <Reveal className="mt-16">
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
