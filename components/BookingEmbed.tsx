import { siteConfig } from "@/lib/site";

/**
 * Embeds the booking calendar when NEXT_PUBLIC_BOOKING_URL is set
 * (Cal.com, Calendly or Google Calendar appointment page). Renders nothing
 * otherwise, so pages still work before a calendar exists.
 */
export function BookingEmbed({ title = "Book a free consultation" }: { title?: string }) {
  if (!siteConfig.bookingUrl) return null;

  const src = siteConfig.bookingUrl.includes("?")
    ? `${siteConfig.bookingUrl}&utm_source=website&utm_medium=embed`
    : `${siteConfig.bookingUrl}?utm_source=website&utm_medium=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel">
      <div className="border-b border-line px-6 py-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-steel">
          Calendar
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-heading">
          {title}
        </h2>
        <p className="mt-1 text-sm text-steel">
          Pick a 20-minute slot that suits you. Times show in your time zone.
        </p>
      </div>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="h-[680px] w-full border-0"
      />
    </div>
  );
}
