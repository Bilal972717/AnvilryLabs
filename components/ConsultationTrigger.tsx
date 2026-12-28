"use client";

import type { ReactNode } from "react";
import { useAudit } from "@/components/AuditProvider";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

type ConsultationTriggerProps = {
  children: ReactNode;
  className?: string;
  location?: string;
};

function bookingHref(location: string) {
  const url = new URL(siteConfig.bookingUrl);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_medium", "cta");
  url.searchParams.set("utm_content", location);
  return url.toString();
}

/**
 * "Book a free consultation". Opens the booking page (Calendly) in a new tab
 * when one is configured, otherwise the consultation request dialog.
 */
export function ConsultationTrigger({
  children,
  className,
  location = "unknown",
}: ConsultationTriggerProps) {
  const { openConsultation } = useAudit();

  if (siteConfig.bookingUrl) {
    return (
      <a
        href={bookingHref(location)}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={() => {
          trackEvent("consultation_cta_click", { location });
          trackEvent("click_book_call", { location });
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        trackEvent("consultation_cta_click", { location });
        openConsultation();
      }}
    >
      {children}
    </button>
  );
}
