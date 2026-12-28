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
  ArrowLinkList,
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
import { faqPageJsonLd } from "@/lib/faqs";
import { getArticle } from "@/lib/journal";
import { getService, serviceSlugs } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { getTestimonial } from "@/lib/testimonials";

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

  return pageMetadata({
    title: service.metaTitle.replace(` · ${siteConfig.name}`, ""),
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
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

  const testimonial = service.testimonialId
    ? getTestimonial(service.testimonialId)
    : undefined;

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: service.markets ?? ["US", "GB", "EU", "AE", "SA"],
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
      <JsonLd data={serviceLd} />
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
                <dd className="text-right font-semibold text-ink">
                  {service.priceFrom ? `From ${service.priceFrom}` : "Fixed scope, in writing"}
                </dd>
              </div>
            </dl>
            <TextLink href="/pricing-guide" className="mt-5">
              Read the pricing guide
            </TextLink>
          </div>
        }
      />

      {service.audienceDetail || service.problems ? (
        <Section className="border-b border-line bg-forge-plane">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {service.audienceDetail ? (
              <div>
                <SectionHeader eyebrow="Who it is for" title="Built for teams like yours." />
                <Reveal delayMs={80}>
                  <p className="mt-6 text-base leading-relaxed text-steel">
                    {service.audienceDetail}
                  </p>
                </Reveal>
              </div>
            ) : null}
            {service.problems ? (
              <div>
                <SectionHeader eyebrow="Problems we solve" title="What we fix." />
                <div className="mt-6">
                  <NumberedRows
                    compact
                    variant="rows"
                    items={service.problems.map((item) => ({ title: item }))}
                  />
                </div>
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      {service.sections?.length ? (
        <Section className="border-b border-line bg-workshop">
          <div className="divide-y divide-line">
            {service.sections.map((section, i) => (
              <div
                key={section.heading}
                id={section.id}
                className="grid scroll-mt-32 gap-6 py-12 first:pt-0 last:pb-0 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
              >
                <Reveal>
                  {section.eyebrow ? <Eyebrow>{section.eyebrow}</Eyebrow> : null}
                  <h2 className="mt-3 font-display text-[27px] font-bold tracking-tight text-heading">
                    {section.heading}
                  </h2>
                </Reveal>
                <Reveal delayMs={Math.min(i, 2) * 40 + 60}>
                  <div className="space-y-4">
                    {section.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)} className="text-base leading-relaxed text-ink-soft">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.list ? (
                    <div className="mt-6">
                      <CheckList items={section.list} columns={1} />
                    </div>
                  ) : null}
                  {section.links ? (
                    section.links.some((l) => l.body) ? (
                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {section.links.map((link) => (
                          <LinkCard
                            key={link.href}
                            href={link.href}
                            title={link.label}
                            body={link.body}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                        {section.links.map((link) => (
                          <TextLink key={link.href} href={link.href}>
                            {link.label}
                          </TextLink>
                        ))}
                      </div>
                    )
                  ) : null}
                </Reveal>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <SplitSection
        eyebrow="Process"
        title="How we deliver it."
        body="Every project runs on our six-stage process, and every stage ends with something you can hold: a document, a demo or a live system."
        action={<TextLink href="/process">See the six stages</TextLink>}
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

      <Section className="border-y border-line bg-forge-plane">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {testimonial ? (
            <Reveal>
              <Eyebrow>From a client</Eyebrow>
              <blockquote className="mt-4 border-l-2 border-heat pl-5">
                <p className="font-display text-xl leading-snug text-heading sm:text-2xl">
                  “{testimonial.quote}”
                </p>
                <footer className="mt-4 text-sm text-steel">
                  {testimonial.name} · {testimonial.meta}
                </footer>
              </blockquote>
              <TextLink href="/work" className="mt-5">
                See our work
              </TextLink>
            </Reveal>
          ) : null}
          <Reveal delayMs={60}>
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-3 font-display text-[27px] font-bold tracking-tight text-heading">
              {service.priceFrom ? `From ${service.priceFrom}` : "Fixed quote, agreed up front"}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-steel">
              We quote a fixed price for the agreed scope before any work
              starts. Changes are priced before they are built, so there are no
              surprise invoices.
            </p>
            <TextLink href="/pricing-guide" className="mt-5">
              Read the pricing guide
            </TextLink>
          </Reveal>
        </div>
      </Section>

      <SplitSection
        eyebrow="FAQ"
        title="Questions, answered."
        className="bg-workshop"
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

      <SplitSection
        eyebrow="Free audit"
        title="See what is holding your site back."
        body="Send your URL and get a written review of speed, SEO and structure, highest-impact fixes first."
        className="border-t border-line bg-workshop"
      >
        <Reveal delayMs={80}>
          <InlineAuditForm location={`service_${service.slug}`} />
        </Reveal>
      </SplitSection>

      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <ServiceCta location={`service_${service.slug}`} />
        </Reveal>
      </Section>
    </>
  );
}
