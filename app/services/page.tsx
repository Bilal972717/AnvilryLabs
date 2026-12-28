import { AuditTrigger } from "@/components/AuditTrigger";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Reveal } from "@/components/Reveal";
import { ServiceCta } from "@/components/ServiceCta";
import {
  ArrowLinkList,
  LinkCard,
  PageHero,
  SectionHeader,
  btnPrimary,
  btnSecondary,
} from "@/components/site/kit";
import { pageMetadata } from "@/lib/seo";
import { servicePages } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Shopify, WooCommerce, migrations and speed optimization, plus custom software, web development, CMS platforms and ecommerce SEO from Anvilry Labs.",
  path: "/services",
});

const lines = [
  {
    n: "00",
    title: "Shopify & WooCommerce",
    href: "/services/ecommerce",
    body: "Store builds, migrations, speed and international selling for Shopify, Shopify Plus and WooCommerce brands in the US, UK, EU and GCC.",
    children: [
      { label: "Shopify development", href: "/services/shopify-development" },
      { label: "Shopify migration", href: "/services/shopify-migration" },
      { label: "Shopify speed optimization", href: "/services/shopify-speed-optimization" },
      { label: "Ecommerce SEO", href: "/services/ecommerce-seo" },
      { label: "WooCommerce development", href: "/services/woocommerce-development" },
      { label: "Web development in Dubai", href: "/web-development-dubai" },
    ],
  },
  {
    n: "01",
    title: "Bespoke Builds",
    href: "/services/bespoke-builds",
    body: "Custom websites, web apps, mobile apps and software built from scratch. Exactly what the business needs, built to scale.",
    children: [
      { label: "Web development", href: "/services/web-development" },
      { label: "Web development in Dubai", href: "/web-development-dubai" },
      { label: "Mobile app development", href: "/services/app-development" },
      { label: "Mobile apps in Dubai", href: "/mobile-app-development-dubai" },
      { label: "Custom software", href: "/services/custom-software" },
    ],
  },
  {
    n: "02",
    title: "Accelerated Builds",
    href: "/services/accelerated-builds",
    body: "Template-based websites and apps, tailored and polished. A professional launch in a fraction of the time and budget, never a lesser option.",
    children: [] as { label: string; href: string }[],
  },
  {
    n: "03",
    title: "Managed Platforms",
    href: "/services/managed-platforms",
    body: "CMS-based builds your team can run themselves, with training and support. Control over content without depending on us.",
    children: [
      { label: "CMS builds", href: "/services/cms-builds" },
      { label: "Ecommerce stores", href: "/services/ecommerce" },
    ],
  },
  {
    n: "04",
    title: "Findability",
    href: "/services/findability",
    body: "SEO is part of the build, not an afterthought. Traffic and enquiries from the right people.",
    children: [
      { label: "Ecommerce SEO", href: "/services/ecommerce-seo" },
      { label: "SEO in Dubai", href: "/seo-company-dubai" },
      { label: "Free audit", href: "/free-audit" },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        variant="split"
        video="/hero-dev.mp4"
        chips={[
          { label: "Service lines", value: "Commerce + four" },
          { label: "SEO", value: "From sprint one" },
        ]}
        image="/hero-dev-poster.jpg"
        imagePosition="70% 50%"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        eyebrow="Services"
        title="Built to last. Easy to find."
        lead="Commerce plus four service lines, with dedicated pages for the searches that lead to real enquiries. We describe the work by the outcome, not only the technology."
        actions={
          <>
            <ConsultationTrigger location="services_hero" className={btnPrimary}>
              Book a free consultation
            </ConsultationTrigger>
            <AuditTrigger location="services_hero" className={btnSecondary}>
              Get my free audit
            </AuditTrigger>
          </>
        }
      />

      <section className="bg-workshop py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Service lines"
            title="Pick the track that fits."
            aside="Same standard on every line: written scope, a named contact and a working demo at each milestone."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {lines.map((line, i) => (
              <LinkCard
                key={line.n}
                href={line.href}
                eyebrow={`${line.n} / ${line.title.split(" ")[0]}`}
                title={line.title}
                body={line.body}
                delayMs={i * 80}
                className={i === 0 ? "md:col-span-2" : ""}
              >
                {line.children.length > 0 ? (
                  <ArrowLinkList
                    columns={i === 0 ? 3 : 1}
                    items={line.children.map((child) => ({
                      href: child.href,
                      label: child.label,
                    }))}
                  />
                ) : null}
              </LinkCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-forge-plane py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="All service pages"
            title="Every page, one list."
            body="Jump straight to the service you came for."
          />
          <Reveal delayMs={80} className="mt-10">
            <ArrowLinkList
              columns={3}
              items={servicePages.map((page) => ({
                href: `/services/${page.slug}`,
                label: page.title,
              }))}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-workshop py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <ServiceCta
              title="Not sure which fits?"
              body="Book a free consultation and we’ll map the right service line to your goal."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
