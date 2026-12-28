import { sendLeadEmails, type LeadRecord } from "@/lib/mail";

/**
 * Receives lead form submissions, then:
 * 1. appends a row to the Google Sheet CRM via LEAD_WEBHOOK_URL (a Google
 *    Apps Script web app, see docs/growth/lead-sheet-apps-script.js),
 * 2. emails the team and sends the visitor a confirmation over SMTP
 *    (SMTP_* env vars, your Spacemail mailbox).
 *
 * Spam protection: a hidden honeypot field and a per-IP rate limit.
 *
 * If neither the sheet nor email is configured, or both fail, the route
 * returns an error and the client falls back to the mailto flow, so no lead
 * is ever silently dropped.
 */

const MAX_FIELD = 2000;

/*
 * Best-effort rate limit: 5 submissions per IP per 10 minutes. Counts live in
 * memory, so each serverless instance keeps its own window; that is enough to
 * stop a form-spamming script without adding a datastore.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
const TYPES = new Set(["audit", "consultation", "enquiry"]);

function clean(value: unknown, max = MAX_FIELD) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  const mailConfigured = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
  if (!webhook && !mailConfigured) {
    return Response.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }

  if (rateLimited(clientIp(request))) {
    return Response.json({ ok: false, reason: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, reason: "bad_json" }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "company_url" field.
  if (clean(body.company_url)) {
    return Response.json({ ok: true });
  }

  const type = clean(body.type, 20);
  const email = clean(body.email, 200);
  if (!TYPES.has(type) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const attribution: Record<string, string> = {};
  if (body.attribution && typeof body.attribution === "object") {
    for (const [k, v] of Object.entries(body.attribution as Record<string, unknown>)) {
      if (/^(first|last)_[a-z_]+$/.test(k)) attribution[k] = clean(v, 300);
    }
  }

  const lead: LeadRecord = {
    date: new Date().toISOString(),
    type,
    stage: "new",
    name: clean(body.name, 200),
    email,
    website: clean(body.website, 300),
    focus: clean(body.focus, 200),
    message: clean(body.message),
    page: clean(body.page, 300),
    source: clean(body.source, 300),
    ...attribution,
  };

  let stored = false;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, source: lead.source || "website" }),
      });
      stored = res.ok;
      if (!res.ok) console.error("lead webhook failed", res.status);
    } catch (error) {
      console.error("lead webhook failed", error);
    }
  }

  const { sent } = await sendLeadEmails(lead);

  if (!stored && !sent) {
    return Response.json({ ok: false, reason: "upstream" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
