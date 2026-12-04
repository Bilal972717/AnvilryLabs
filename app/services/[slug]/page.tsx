import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuditTrigger } from "@/components/AuditTrigger";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  ArrowLinkList,
  CheckList,
  Eyebrow,
  NumberedRows,
  PageHero,
  Section,
  SectionHeader,
  SplitSection,
  TextLink,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";
import { faqPageJsonLd } from "@/lib/faqs";
import { getArticle } from "@/lib/journal";
import { getService, serviceSlugs } from "@/lib/services";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.metaTitle.replace(` · ${siteConfig.name}`, ""),
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: absoluteUrl(`/services/${service.slug}`),
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedArticles = service.relatedArticles
    .map((articleSlug) => getArticle(articleSlug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));
  const relatedServices = service.relatedServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const professionalServiceLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${service.title} · ${siteConfig.name}`,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: ["US", "GB", "EU", "AE", "SA"],
  };

  const steps = service.process.map((step) => {
    const [title, ...rest] = step.split(": ");
    const body = rest.join(": ");
    return body
      ? { title, body: body.charAt(0).toUpperCase() + body.slice(1) }
      : { title: step };
  });

  return (
    <>
      <JsonLd data={professionalServiceLd} />
      <JsonLd data={faqPageJsonLd(service.faqs)} />

      <PageHero
        image="/hero-dev-poster.jpg"
        imagePosition="70% 50%"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        eyebrow={`${service.line} · ${service.title}`}
        title={service.h1}
        lead={service.intro}
        actions={
          <>
            <ConsultationTrigger location={`service_${service.slug}`} className={btnPrimary}>
              Book a free consultation
            </ConsultationTrigger>
            <AuditTrigger location={`service_${service.slug}`} className={btnSecondary}>
              Get my free audit
            </AuditTrigger>
          </>
        }
        aside={
          <div className="surface-card rounded-2xl p-7">
            <Eyebrow>At a glance</Eyebrow>
            <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between gap-6 py-3.5">
                <dt className="text-steel">Service line</dt>
                <dd className="text-right font-semibold text-ink">{service.line}</dd>
              </div>
              <div className="flex justify-between gap-6 py-3.5">
                <dt className="text-steel">Built for</dt>
                <dd className="text-right font-semibold text-ink">{service.audience}</dd>
              </div>
              <div className="flex justify-between gap-6 py-3.5">
                <dt className="text-steel">Pricing</dt>
                <dd className="text-right font-semibold text-ink">Fixed scope, in writing</dd>
              </div>
            </dl>
            <TextLink href="/pricing-guide" className="mt-5">
              Read the pricing guide
            </TextLink>
          </div>
        }
      />

      <SplitSection
        eyebrow="Process"
        title="How we deliver it."
        body="Every stage ends with something you can hold: a document, a demo or a live system."
        action={<TextLink href="/process">See the full process</TextLink>}
      >
        <NumberedRows items={steps} compact variant="steps" />
      </SplitSection>

      <Section className="border-y border-line bg-forge-plane">
        <SectionHeader
          eyebrow="Deliverables"
          title="What you walk away with."
          aside="Everything below is yours at handover: code, assets, documentation and access."
        />
        <Reveal delayMs={80} className="mt-10">
          <CheckList items={service.deliverables} />
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader eyebrow="Tech stack" title="Built on proven tools." />
            <Reveal delayMs={80} className="mt-8">
              <CheckList items={service.stack} columns={1} />
            </Reveal>
          </div>
          <div>
            <SectionHeader eyebrow="Trust signals" title="How you know it holds." />
            <Reveal delayMs={120} className="mt-8">
              <CheckList items={service.proof} columns={1} />
            </Reveal>
          </div>
        </div>
      </Section>

      <SplitSection
        eyebrow="FAQ"
        title="Questions, answered."
        className="border-t border-line bg-workshop"
      >
        <Reveal delayMs={80}>
          <Faq items={service.faqs} />
        </Reveal>
      </SplitSection>

      {(relatedServices.length > 0 || relatedArticles.length > 0) && (
        <Section className="border-t border-line bg-forge-plane">
          <SectionHeader eyebrow="Keep reading" title="Related work and guides." />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {relatedServices.length > 0 ? (
              <Reveal>
                <Eyebrow>Related services</Eyebrow>
                <div className="mt-4">
                  <ArrowLinkList
                    items={relatedServices.map((item) => ({
                      href: `/services/${item.slug}`,
                      label: item.title,
                    }))}
                  />
                </div>
              </Reveal>
            ) : null}
            {relatedArticles.length > 0 ? (
              <Reveal delayMs={80}>
                <Eyebrow>Related articles</Eyebrow>
                <div className="mt-4">
                  <ArrowLinkList
                    items={relatedArticles.map((item) => ({
                      href: `/journal/${item.slug}`,
                      label: item.title,
                    }))}
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </Section>
      )}

      <Section>
        <Reveal>
          <ServiceCta />
        </Reveal>
      </Section>
    </>
  );
}
