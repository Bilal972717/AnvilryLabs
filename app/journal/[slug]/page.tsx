import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import { Eyebrow, LinkCard, PageHero, Section } from "@/components/site/kit";
import { getArticle, journalSlugs } from "@/lib/journal";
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

  return {
    title: article.metaTitle.replace(` · ${siteConfig.name}`, ""),
    description: article.metaDescription,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url: absoluteUrl(`/journal/${article.slug}`),
      type: "article",
    },
  };
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const relatedService = getService(article.serviceSlug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.date,
    dateModified: article.date,
    author: {
      "@type": "Organization",
      name: article.author,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: absoluteUrl(`/journal/${article.slug}`),
  };

  return (
    <>
      <JsonLd data={articleLd} />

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
                </div>
              </Reveal>
            ))}

            {relatedService ? (
              <div className="mt-6">
                <Eyebrow>Related service</Eyebrow>
                <div className="mt-4 grid">
                  <LinkCard
                    href={`/services/${relatedService.slug}`}
                    eyebrow={relatedService.line}
                    title={relatedService.title}
                    body={relatedService.audience}
                  />
                </div>
              </div>
            ) : null}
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
