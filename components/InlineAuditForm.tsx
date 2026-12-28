"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  THANK_YOU_PATH,
  buildMailto,
  normalizeWebsite,
  submitLead,
} from "@/lib/lead";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/** "What matters most", from the audit plan: enquiries, speed, rankings or a new build. */
const priorities = ["More enquiries or sales", "Speed", "Search rankings", "A new build"] as const;

const fieldClass =
  "w-full rounded-lg border border-line bg-panel-muted px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-steel/80 focus:border-heat/50 focus:ring-2 focus:ring-heat/30";

/**
 * Three-field audit form (name, email, website) that works on the page,
 * without opening a dialog. Posts to /api/lead and lands on the thank-you
 * page; falls back to a prepared email if the endpoint is unavailable.
 */
export function InlineAuditForm({
  location,
  className,
  compact = false,
}: {
  location: string;
  className?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [fallback, setFallback] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const website = normalizeWebsite(String(form.get("website") || ""));
    const priority = String(form.get("priority") || "");

    setSubmitting(true);
    const stored = await submitLead(
      {
        type: "audit",
        name,
        email,
        website,
        focus: priority || "Not specified",
        company_url: String(form.get("company_url") || ""),
      },
      location,
    );
    setSubmitting(false);

    if (stored) {
      router.push(THANK_YOU_PATH.audit);
      return;
    }

    const mailto = buildMailto(
      "Free website & SEO audit request",
      `Name: ${name}\nEmail: ${email}\nWebsite: ${website}${priority ? `\nWhat matters most: ${priority}` : ""}\n\nPlease send my free written audit.`,
    );
    setFallback(mailto);
    window.location.href = mailto;
  }

  if (fallback) {
    return (
      <div className={cn("rounded-xl border border-line bg-panel p-5", className)}>
        <p className="font-display text-xl font-semibold text-heading">
          Finish in your email app.
        </p>
        <p className="mt-2 text-sm text-steel">
          If a mail window did not open, email{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-brass hover:underline">
            {siteConfig.email}
          </a>{" "}
          with your website and we will send the audit {siteConfig.auditTurnaround}.
        </p>
        <a
          href={fallback}
          className="btn-heat mt-4 inline-flex rounded-lg px-4 py-2.5 text-sm font-semibold text-ink"
        >
          Open mail app again
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-xl border border-line bg-panel p-5 shadow-[0_20px_50px_rgba(18,21,28,0.08)] sm:p-6",
        className,
      )}
      aria-label="Request a free audit"
    >
      <div
        className={cn(
          "grid gap-3",
          compact ? "sm:grid-cols-1" : "sm:grid-cols-3",
        )}
      >
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink-soft">Name</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink-soft">
            Work email
          </span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink-soft">
            Website
          </span>
          <input
            name="website"
            required
            inputMode="url"
            autoComplete="url"
            placeholder="yourstore.com"
            className={fieldClass}
          />
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className="mb-2 text-xs font-medium text-ink-soft">What matters most?</legend>
        <div className="flex flex-wrap gap-2">
          {priorities.map((option) => (
            <label key={option} className="cursor-pointer">
              <input type="radio" name="priority" value={option} className="peer sr-only" />
              <span className="inline-flex rounded-full border border-line bg-panel-muted px-3.5 py-1.5 text-xs font-medium text-ink-soft transition peer-checked:border-heat peer-checked:bg-heat/10 peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-heat hover:border-heat/50">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <input
        type="text"
        name="company_url"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-steel">
          Free written audit {siteConfig.auditTurnaround}. No obligation, no
          mailing list.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn-heat shrink-0 rounded-lg px-6 py-3 text-sm font-semibold text-ink disabled:opacity-70"
        >
          {submitting ? "Sending…" : "Get my free audit"}
        </button>
      </div>
    </form>
  );
}
