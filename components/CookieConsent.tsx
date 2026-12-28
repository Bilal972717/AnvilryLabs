"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readConsent, saveConsent, type ConsentChoice } from "@/lib/analytics";

/** Event that reopens the notice (fired by the footer's "Cookie settings"). */
export const OPEN_COOKIE_SETTINGS = "anvilry:open-cookie-settings";

/**
 * Cookie notice for UK PECR / EU GDPR. Analytics cookies stay off until the
 * visitor accepts; the choice is stored in localStorage and can be changed
 * from the footer at any time.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Read after mount: localStorage is not available during prerender.
    const timer = window.setTimeout(() => setOpen(readConsent() === null), 0);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
    };
  }, []);

  if (!open) return null;

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    setOpen(false);
  }

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-xl rounded-2xl border border-line bg-panel p-5 shadow-[0_20px_60px_rgba(11,18,32,0.25)] sm:bottom-5 sm:left-5 sm:right-auto sm:mx-0"
    >
      <p className="font-display text-lg font-bold tracking-tight text-heading">
        Cookies, briefly.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-steel">
        We use analytics cookies to see which pages help visitors and where
        enquiries come from. They stay off unless you accept.{" "}
        <Link
          href="/privacy#cookies"
          className="font-semibold text-brass underline decoration-heat/60 underline-offset-4 hover:text-ink"
        >
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="btn-heat rounded-lg px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="btn-ghost rounded-lg px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Reject
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the cookie notice. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
    >
      Cookie settings
    </button>
  );
}
