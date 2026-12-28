import { AuditTrigger } from "@/components/AuditTrigger";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Faq } from "@/components/Faq";
import { InlineAuditForm } from "@/components/InlineAuditForm";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  CheckList,
  LinkCard,
  NumberedRows,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";
import type { DubaiPage } from "@/lib/dubai-pages";
import { faqPageJsonLd } from "@/lib/faqs";
import { absoluteUrl, siteConfig } from "@/lib/site";

/** Shared layout for the UAE landing pages (web, app and SEO in Dubai). */
export function DubaiLandingPage({ page }: { page: DubaiPage }) {
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.schema.name,
    serviceType: page.schema.serviceType,
    description: page.schema.description,
    url: absoluteUrl(page.path),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };

  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqPageJsonLd(page.faqs)} />

      <PageHero
        image="/hero-dev-poster.jpg"
        imagePosition="70% 50%"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: page.crumb },
        ]}
        eyebrow="Dubai · UAE · GCC"
        title={page.title}
        highlight={page.highlight}
        lead={page.lead}
        actions={
          <>
            <ConsultationTrigger location={`${page.location}_hero`} className={btnPrimary}>
              Book a free consultation
            </ConsultationTrigger>
            <AuditTrigger location={`${page.location}_hero`} className={btnSecondary}>
              Get my free audit
            </AuditTrigger>
          </>
        }
      />

      <Section>
        <SectionHeader
          eyebrow={page.services.eyebrow}
          title={page.services.title}
          aside={page.services.aside}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {page.services.items.map((item, i) => (
            <LinkCard
              key={item.href}
              href={item.href}
              title={item.title}
              body={item.body}
              delayMs={i * 60}
            />
          ))}
        </div>
      </Section>

      <SplitSection
        eyebrow={page.local.eyebrow}
        title={page.local.title}
        body={page.local.body}
        className="border-y border-line bg-forge-plane"
      >
        <Reveal delayMs={80}>
          <CheckList items={page.local.items} columns={1} />
        </Reveal>
      </SplitSection>

      <SplitSection
        eyebrow="Choosing a partner"
        title={page.choose.title}
        body={page.choose.body}
      >
        <NumberedRows items={page.choose.items} variant="rows" compact />
      </SplitSection>

      <SplitSection
        eyebrow="Process"
        title="How a project runs."
        body="The same process we use for every client, with something you can see at each milestone."
        className="border-y border-line bg-forge-plane"
      >
        <NumberedRows items={page.steps} variant="steps" compact />
      </SplitSection>

      <SplitSection eyebrow="FAQ" title="Questions, answered.">
        <Reveal delayMs={80}>
          <Faq items={page.faqs} />
        </Reveal>
      </SplitSection>

      <SplitSection
        eyebrow="Free audit"
        title={page.auditTitle}
        body={`Send your URL and get a written review of speed, SEO and structure ${siteConfig.auditTurnaround}.`}
        className="border-t border-line bg-workshop"
      >
        <Reveal delayMs={80}>
          <InlineAuditForm location={`${page.location}_audit`} />
        </Reveal>
      </SplitSection>

      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <ServiceCta location={`${page.location}_cta`} />
        </Reveal>
      </Section>
    </>
  );
}
