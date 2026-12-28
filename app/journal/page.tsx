import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  LinkCard,
  PageHero,
  Section,
  SectionHeader,
} from "@/components/site/kit";
import { journalArticles } from "@/lib/journal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Journal",
  description:
    "Answer-first guides on websites, software, SEO and working with an agency — from Anvilry Labs.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <>
      <PageHero
        image="/hero-dev-poster.jpg"
        imagePosition="70% 50%"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Journal" },
        ]}
        eyebrow="Journal"
        title="Clear answers before the brief."
        lead="Practical guides for founders and operators. Each piece ends with a next step — consultation, audit or a related service."
      />

      <Section>
        <SectionHeader
          eyebrow="Latest"
          title="Read before you build."
          aside={`${journalArticles.length} answer-first guides on websites, software, SEO and working with an agency.`}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {journalArticles.map((article, index) => (
            <LinkCard
              key={article.slug}
              href={`/journal/${article.slug}`}
              eyebrow={`${article.date} · ${article.author}`}
              title={article.title}
              body={article.summary}
              delayMs={Math.min(index * 60, 240)}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass">
                Read article
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </LinkCard>
          ))}
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <Reveal>
          <ServiceCta
            title="Rather talk it through?"
            body="Book a free consultation, or claim a written audit of your current site."
            location="journal_cta"
          />
        </Reveal>
      </Section>
    </>
  );
}
