type TrackProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Conversion events used across the site (mirror these as GA4 key events):
 * - audit_request_submit        free audit form submitted
 * - consultation_request_submit consultation request submitted
 * - contact_form_submit         project enquiry submitted
 * - click_email                 any mailto: link clicked
 * - click_book_call             a "Book a free consultation" button opened the booking page
 * - pricing_guide_view          /pricing-guide viewed
 * - generate_lead               fired alongside every successful form submit
 */
/* ------------------------------------------------------------------ */
/* Cookie consent (Google Consent Mode v2)                             */
/* ------------------------------------------------------------------ */

export const CONSENT_KEY = "anvilry-consent";
export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

/** Stores the visitor's choice and tells GA4 / GTM about it. */
export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Private mode: the choice lasts for this page view only.
  }
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ??
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments as unknown as Record<string, unknown>);
    };
  gtag("consent", "update", {
    analytics_storage: choice,
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  });
  trackEvent("cookie_consent", { choice });
}

export function trackEvent(event: string, props: TrackProps = {}) {
  if (typeof window === "undefined") return;

  const payload = { event, ...props };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === "function") {
    window.gtag("event", event, props);
  }
}

/* ------------------------------------------------------------------ */
/* Lead source attribution (first touch + last touch UTM parameters)   */
/* ------------------------------------------------------------------ */

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type Attribution = Partial<Record<(typeof UTM_KEYS)[number], string>> & {
  referrer?: string;
  landing_page?: string;
  captured_at?: string;
};

const FIRST_KEY = "al_first_touch";
const LAST_KEY = "al_last_touch";

function readStore(key: string): Attribution | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

function writeStore(key: string, value: Attribution) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked (private mode); attribution is best effort.
  }
}

/** Call once per page view. Records UTMs and external referrers. */
export function captureAttribution() {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const touch: Attribution = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) touch[key] = value.slice(0, 120);
  }

  const referrer = document.referrer;
  const external =
    referrer && !referrer.startsWith(window.location.origin) ? referrer : "";

  if (Object.keys(touch).length === 0 && !external) {
    // Internal navigation: keep what we have, but make sure a first touch exists.
    if (!readStore(FIRST_KEY)) {
      writeStore(FIRST_KEY, {
        utm_source: "direct",
        landing_page: window.location.pathname,
        captured_at: new Date().toISOString(),
      });
    }
    return;
  }

  const record: Attribution = {
    ...touch,
    ...(external ? { referrer: external.slice(0, 200) } : {}),
    landing_page: window.location.pathname,
    captured_at: new Date().toISOString(),
  };

  if (!readStore(FIRST_KEY)) writeStore(FIRST_KEY, record);
  writeStore(LAST_KEY, record);
}

/** Flat attribution fields to attach to a lead. */
export function getAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const first = readStore(FIRST_KEY) ?? {};
  const last = readStore(LAST_KEY) ?? first;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(first)) if (v) out[`first_${k}`] = v;
  for (const [k, v] of Object.entries(last)) if (v) out[`last_${k}`] = v;
  return out;
}

/** Short human label for the lead sheet "source" column. */
export function sourceLabel(): string {
  if (typeof window === "undefined") return "unknown";
  const last = readStore(LAST_KEY) ?? readStore(FIRST_KEY);
  if (!last) return "direct";
  if (last.utm_source) {
    return [last.utm_source, last.utm_medium, last.utm_campaign]
      .filter(Boolean)
      .join(" / ");
  }
  if (last.referrer) {
    try {
      return new URL(last.referrer).hostname;
    } catch {
      return "referral";
    }
  }
  return "direct";
}
