import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TrackView } from "@/components/Analytics";
import { BookingEmbed } from "@/components/BookingEmbed";
import { TrustpilotWidget } from "@/components/TrustpilotWidget";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ type: string }>;
};

const copy = {
  audit: {
    title: "Your audit request is in.",
    body: `We will review your site and send a written audit ${siteConfig.auditTurnaround}, with the highest-impact fixes listed first.`,
    next: [
      "We check speed, technical SEO and the path to purchase or enquiry on mobile.",
      "You get a short written report, fixes ordered by impact.",
      "If it helps, we walk you through it on a 20-minute call. No obligation.",
    ],
    event: "thank_you_audit",
  },
  consultation: {
    title: "Your consultation request is in.",
    body: "We reply within one working day with times for a short call. If you would rather pick a slot now, use the calendar below.",
    next: [
      "We read what you sent and come prepared with questions.",
      "On the call we cover goals, approach and whether we are a fit.",
      "You get clear next steps in writing afterwards.",
    ],
    event: "thank_you_consultation",
  },
  enquiry: {
    title: "Thanks, we have your enquiry.",
    body: "A named person will reply within one working day with a clear next step.",
    next: [
      "We read your brief and note any questions.",
      "We suggest the right service line and a rough shape for the work.",
      "If it fits, we move to a written Blueprint and fixed quote.",
    ],
    event: "thank_you_enquiry",
  },
} as const;

type LeadType = keyof typeof copy;

export function generateStaticParams() {
  return Object.keys(copy).map((type) => ({ type }));
}

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({ params }: PageProps) {
  const { type } = await params;
  if (!(type in copy)) notFound();
  const page = copy[type as LeadType];

  return (
    <div className="bg-workshop">
      <TrackView event={page.event} />
      <section className="mx-auto max-w-3xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-heat-deep">
            Received
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-heading sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-steel">{page.body}</p>

          <h2 className="mt-10 font-display text-2xl font-bold tracking-tight text-heading">
            What happens next
          </h2>
          <ol className="mt-4 space-y-3">
            {page.next.map((step, i) => (
              <li key={step} className="flex gap-4 text-base text-steel">
                <span className="font-mono text-[11px] text-heat-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-sm text-steel">
            While you wait:{" "}
            <Link href="/pricing-guide" className="font-semibold text-brass underline decoration-heat/60 underline-offset-4 hover:text-ink">
              read the pricing guide
            </Link>{" "}
            or{" "}
            <Link href="/journal" className="font-semibold text-brass underline decoration-heat/60 underline-offset-4 hover:text-ink">
              browse the journal
            </Link>
            .
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-12 sm:px-8">
        <div className="rounded-2xl border border-line bg-panel p-6">
          <p className="text-sm text-steel">
            Worked with us before? A short review helps other businesses find us.
          </p>
          <TrustpilotWidget className="mt-4" />
        </div>
      </section>

      {type !== "enquiry" ? (
        <section className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
          <BookingEmbed title="Want to talk it through? Pick a time." />
        </section>
      ) : null}
    </div>
  );
}
