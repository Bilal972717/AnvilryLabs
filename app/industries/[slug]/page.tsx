import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuditTrigger } from "@/components/AuditTrigger";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { InlineAuditForm } from "@/components/InlineAuditForm";
import { ServiceCta } from "@/components/ServiceCta";
import {
  CheckList,
  Eyebrow,
  LinkCard,
  NumberedRows,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  TextLink,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";
import { getTestimonial } from "@/lib/testimonials";
import { faqPageJsonLd } from "@/lib/faqs";
import { getIndustry, industrySlugs } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";
import { siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return pageMetadata({
    title: industry.metaTitle.replace(` · ${siteConfig.name}`, ""),
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
    type: "website",
  });
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const relatedServices = industry.services
    .map((serviceSlug) => getService(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const testimonial = industry.testimonialId
    ? getTestimonial(industry.testimonialId)
    : undefined;

  return (
    <>
      <JsonLd data={faqPageJsonLd(industry.faqs)} />

      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.title },
        ]}
        eyebrow={`Industries · ${industry.title}`}
        title={industry.h1}
        lead={industry.intro}
        actions={
          <>
            <ConsultationTrigger location={`industry_${industry.slug}`} className={btnPrimary}>
              Book a free consultation
            </ConsultationTrigger>
            <AuditTrigger location={`industry_${industry.slug}`} className={btnSecondary}>
              Get my free audit
            </AuditTrigger>
          </>
        }
      />

      <SplitSection
        eyebrow="Common challenges"
        title="What usually goes wrong."
        body="The problems we see most often in this sector, before anyone calls us."
      >
        <NumberedRows compact variant="rows" items={industry.challenges.map((item) => ({ title: item }))} />
      </SplitSection>

      <Section className="border-y border-line bg-forge-plane">
        <SectionHeader
          eyebrow="Our approach"
          title="How we fix it."
          aside="Built into the Blueprint from day one, not bolted on after launch."
        />
        <Reveal delayMs={80} className="mt-10">
          <CheckList items={industry.approach} />
        </Reveal>
      </Section>

      {relatedServices.length > 0 ? (
        <Section>
          <SectionHeader
            eyebrow="Related services"
            title="The services that fit."
            aside={<TextLink href="/services">All services</TextLink>}
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {relatedServices.map((service, i) => (
              <LinkCard
                key={service.slug}
                href={`/services/${service.slug}`}
                eyebrow={service.line}
                title={service.title}
                body={service.audience}
                delayMs={i * 60}
              />
            ))}
          </div>
        </Section>
      ) : null}

      {testimonial ? (
        <Section className="border-t border-line bg-forge-plane">
          <Reveal>
            <Eyebrow>From a client</Eyebrow>
            <blockquote className="mt-4 max-w-3xl border-l-2 border-heat pl-5">
              <p className="font-display text-xl leading-snug text-heading sm:text-2xl">
                “{testimonial.quote}”
              </p>
              <footer className="mt-4 text-sm text-steel">
                {testimonial.name} · {testimonial.meta}
              </footer>
            </blockquote>
          </Reveal>
        </Section>
      ) : null}

      <SplitSection
        eyebrow="Free audit"
        title="Get a free audit of your site."
        body="A written review of speed, SEO and structure, highest-impact fixes first, within 2 working days."
        className="border-t border-line bg-workshop"
      >
        <Reveal delayMs={80}>
          <InlineAuditForm location={`industry_${industry.slug}`} />
        </Reveal>
      </SplitSection>

      <SplitSection
        eyebrow="FAQ"
        title="Questions, answered."
        className="border-t border-line bg-workshop"
      >
        <Reveal delayMs={80}>
          <Faq items={industry.faqs} />
        </Reveal>
      </SplitSection>

      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <ServiceCta location={`industry_${industry.slug}`} />
        </Reveal>
      </Section>
    </>
  );
}
