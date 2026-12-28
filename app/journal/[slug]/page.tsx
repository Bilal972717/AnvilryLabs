import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { InlineAuditForm } from "@/components/InlineAuditForm";
import { ServiceCta } from "@/components/ServiceCta";
import { Eyebrow, LinkCard, PageHero, Section } from "@/components/site/kit";
import { faqPageJsonLd } from "@/lib/faqs";
import { getArticle, journalSlugs } from "@/lib/journal";
import { pageMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return journalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return pageMetadata({
    title: article.metaTitle.replace(` · ${siteConfig.name}`, ""),
    description: article.metaDescription,
    path: `/journal/${article.slug}`,
    type: "article",
  });
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const relatedServiceList = [article.serviceSlug, ...(article.relatedServices ?? [])]
    .map((slug) => getService(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: article.author, url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo-primary-light.png`,
      },
    },
    image: `${siteConfig.url}/og-banner.jpg`,
    mainEntityOfPage: absoluteUrl(`/journal/${article.slug}`),
  };

  return (
    <>
      <JsonLd data={articleLd} />
      {article.faqs?.length ? <JsonLd data={faqPageJsonLd(article.faqs)} /> : null}

      <PageHero
        promises={false}
        image="/hero-dev-poster.jpg"
        imagePosition="70% 50%"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Journal", href: "/journal" },
          { label: article.title },
        ]}
        eyebrow={`${article.date} · ${article.author}`}
        title={article.title}
        lead={article.summary}
      />

      <section className="bg-workshop py-16 sm:py-24">
        <article className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="In this article" className="sticky top-40">
              <Eyebrow>In this article</Eyebrow>
              <ol className="mt-4 space-y-3 border-l border-line">
                {article.sections.map((section, i) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${i + 1}`}
                      className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-steel transition hover:border-heat hover:text-ink"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="max-w-3xl">
            {article.sections.map((section, i) => (
              <Reveal
                key={section.heading}
                className="scroll-mt-40 border-t border-line py-10 first:border-t-0 first:pt-0"
              >
                <div id={`section-${i + 1}`} className="scroll-mt-40" />
                <p className="font-mono text-[11px] text-heat">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-display text-[27px] font-bold tracking-tight text-heading">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="text-base leading-relaxed text-ink-soft sm:text-lg"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list ? (
                    section.ordered ? (
                      <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-ink-soft marker:font-mono marker:text-sm marker:text-heat-deep sm:text-lg">
                        {section.list.map((item) => (
                          <li key={item.slice(0, 48)}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed text-ink-soft marker:text-heat-deep sm:text-lg">
                        {section.list.map((item) => (
                          <li key={item.slice(0, 48)}>{item}</li>
                        ))}
                      </ul>
                    )
                  ) : null}
                  {section.after?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="text-base leading-relaxed text-ink-soft sm:text-lg"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}

            {article.faqs?.length ? (
              <Reveal className="border-t border-line py-10">
                <Eyebrow>FAQ</Eyebrow>
                <h2 className="mt-2 font-display text-[27px] font-bold tracking-tight text-heading">
                  Common questions
                </h2>
                <div className="mt-4 divide-y divide-line border-y border-line">
                  {article.faqs.map((item) => (
                    <div key={item.q} className="py-4">
                      <h3 className="font-display text-lg font-semibold text-heading">{item.q}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-steel">{item.a}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ) : null}

            {relatedServiceList.length > 0 ? (
              <div className="mt-6">
                <Eyebrow>
                  {relatedServiceList.length > 1 ? "Related services" : "Related service"}
                </Eyebrow>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {relatedServiceList.map((service) => (
                    <LinkCard
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      eyebrow={service.line}
                      title={service.title}
                      body={service.audience}
                      className={relatedServiceList.length === 1 ? "sm:col-span-2" : ""}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            <Reveal className="surface-card mt-12 rounded-2xl p-6 sm:p-8">
              <Eyebrow>Free audit</Eyebrow>
              <h2 className="mt-2 font-display text-[27px] font-bold tracking-tight text-heading">
                Want this checked on your own site?
              </h2>
              <p className="mt-2 text-base text-steel">
                Send your URL and we will send a written audit of speed, SEO and
                structure within 2 working days. No obligation.
              </p>
              <InlineAuditForm location={`journal_${article.slug}`} compact className="mt-5" />
            </Reveal>
          </div>
        </article>
      </section>

      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <ServiceCta location={`article_${article.slug}`} />
        </Reveal>
      </Section>
    </>
  );
}
