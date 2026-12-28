"use client";

import { getAttribution, sourceLabel, trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

export type LeadType = "audit" | "consultation" | "enquiry";

export type LeadInput = {
  type: LeadType;
  email: string;
  name?: string;
  website?: string;
  focus?: string;
  message?: string;
  company_url?: string; // honeypot
};

const EVENT_BY_TYPE: Record<LeadType, string> = {
  audit: "audit_request_submit",
  consultation: "consultation_request_submit",
  enquiry: "contact_form_submit",
};

export const THANK_YOU_PATH: Record<LeadType, string> = {
  audit: "/thank-you/audit",
  consultation: "/thank-you/consultation",
  enquiry: "/thank-you/enquiry",
};

export function normalizeWebsite(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Sends a lead to /api/lead. Returns true when it was stored. On false the
 * caller should fall back to the mailto flow.
 */
export async function submitLead(
  input: LeadInput,
  location: string,
): Promise<boolean> {
  const source = sourceLabel();
  trackEvent(EVENT_BY_TYPE[input.type], {
    location,
    focus: input.focus,
    has_website: Boolean(input.website),
    lead_source: source,
  });

  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...input,
        page: window.location.pathname,
        source,
        attribution: getAttribution(),
      }),
    });
    if (!res.ok) return false;
    trackEvent("generate_lead", { lead_type: input.type, location, lead_source: source });
    return true;
  } catch {
    return false;
  }
}

export function buildMailto(subject: string, body: string) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
