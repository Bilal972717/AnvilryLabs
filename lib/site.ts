export const siteConfig = {
  name: "Anvilry Labs",
  url: "https://www.anvilrylabs.com",
  email: "hello@anvilrylabs.com",
  tagline: "Software, properly forged.",
  /** Promise shown wherever the free audit is offered. */
  auditTurnaround: "within 2 working days",
  /**
   * Booking page. Embedded on /contact, /free-audit and the thank-you pages,
   * and "Book a free consultation" buttons open it directly.
   */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://calendly.com/anvilrylabs/30min",
  description:
    "Websites, apps and custom software built with a craftsperson’s care and an engineer’s rigor, then made easy to find.",
  /** Company profiles: shown in the footer and listed in schema sameAs. */
  social: {
    linkedin: "https://www.linkedin.com/company/anvilry-labs/",
    clutch: "https://clutch.co/profile/anvilry-labs",
    trustpilot: "https://www.trustpilot.com/review/anvilrylabs.com",
    /** Google Business Profile (stable knowledge-graph link). */
    google: "https://www.google.com/search?kgmid=/g/11_1qg31bd",
  },
} as const;

/** Profile URLs for schema.org sameAs. */
export const sameAs: string[] = Object.values(siteConfig.social);

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}
