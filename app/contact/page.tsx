import { AnvilryLogo } from "@/components/AnvilryLogo";
import { BookingEmbed } from "@/components/BookingEmbed";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { ArrowUpRight, Clock, Mail, Receipt, UserRound } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, HeroBackdrop } from "@/components/site/kit";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Anvilry Labs to start a project or ask a question. We reply within one working day.",
  path: "/contact",
});

const points = [
  {
    icon: Clock,
    title: "One working day",
    body: "We reply with a clear next step, not a sales script.",
  },
  {
    icon: UserRound,
    title: "Named contact",
    body: "One person owns the conversation from first reply onward.",
  },
  {
    icon: Receipt,
    title: "No hidden costs",
    body: "Scope and pricing stay in writing before anything is built.",
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <HeroBackdrop />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-40 lg:self-start">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <Eyebrow accent className="mt-8">Contact</Eyebrow>
          <h1 className="mt-6 font-display text-[2.5rem] lg:text-[72px] font-medium leading-[1.05] tracking-[-0.03em] text-heading">
            Start a project.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Tell us what you are building. We’ll tell you exactly how we’d
            approach it — usually within one working day.
          </p>

          <a
            href={`mailto:${siteConfig.email}`}
            className="group mt-8 inline-flex items-center gap-3 rounded-xl border border-line bg-panel px-4 py-3 text-sm font-semibold text-ink shadow-(--shadow-soft) transition hover:border-heat/50"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-heat/10 text-heat transition group-hover:bg-heat group-hover:text-white">
              <Mail aria-hidden="true" className="h-4 w-4" />
            </span>
            {siteConfig.email}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-steel transition group-hover:rotate-45 group-hover:text-heat" />
          </a>

          <ul className="mt-10 border-b border-line">
            {points.map((point) => {
              const Icon = point.icon;
              return (
                <li key={point.title} className="flex gap-4 border-t border-line py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-heat/10 text-heat">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold tracking-tight text-heading">
                      {point.title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-steel">
                      {point.body}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal
          delayMs={90}
          className="panel-shadow relative overflow-hidden rounded-3xl border border-line bg-panel"
        >
          <span className="absolute inset-x-0 top-0 h-0.5 heat-bar" />
          <div className="flex items-center justify-between border-b border-line px-6 py-4 sm:px-8">
            <div className="flex flex-col gap-1 text-left">
              <AnvilryLogo variant="light" className="h-11" />
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-steel">
                Enquiry desk
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-forge px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-heat" aria-hidden="true" />
              Reply in 1 day
            </span>
          </div>
          <div className="p-6 text-left sm:p-8">
            <ContactForm />
          </div>
        </Reveal>

        <Reveal delayMs={120} className="lg:col-span-2">
          <BookingEmbed />
        </Reveal>
      </div>
    </section>
  );
}
