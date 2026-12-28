import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site";

/**
 * Server-only. SMTP mail for lead notifications and visitor confirmations, sent from your
 * Spacemail address. Configure SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS
 * (see .env.example). When SMTP_USER is unset, sending is skipped.
 */
function transport() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "mail.spacemail.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

export type LeadRecord = {
  date: string;
  type: string;
  name: string;
  email: string;
  website: string;
  focus: string;
  message: string;
  page: string;
  source: string;
  [key: string]: string;
};

const TYPE_LABEL: Record<string, string> = {
  audit: "free audit",
  consultation: "consultation",
  enquiry: "project enquiry",
};

function confirmationText(lead: LeadRecord) {
  const hello = lead.name ? `Hi ${lead.name.split(" ")[0]},` : "Hi,";
  const sign = `\n\n${siteConfig.name}\n${siteConfig.url.replace("https://", "")}`;
  if (lead.type === "audit") {
    return `${hello}

Thanks for requesting a free audit${lead.website ? ` of ${lead.website}` : ""}. We have it.

You will get a written review of speed, technical SEO and structure ${siteConfig.auditTurnaround}, with the highest-impact fixes listed first. If we need anything from you before then, we will reply to this email.

Want to talk it through? Book a 30-minute call: ${siteConfig.bookingUrl}${sign}`;
  }
  return `${hello}

Thanks for getting in touch. We have your ${TYPE_LABEL[lead.type] ?? "message"} and a named person will reply within one working day with a clear next step.

If you would rather pick a time now, book a 30-minute call: ${siteConfig.bookingUrl}${sign}`;
}

/**
 * Emails the team about a new lead and sends the visitor a confirmation.
 * Never throws: a mail failure must not lose a lead that is already stored.
 */
export async function sendLeadEmails(lead: LeadRecord): Promise<{ sent: boolean }> {
  const mailer = transport();
  if (!mailer) return { sent: false };

  const from = `"${siteConfig.name}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`;
  const notifyTo = process.env.LEAD_NOTIFY_EMAIL || siteConfig.email;

  const details = Object.entries(lead)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const results = await Promise.allSettled([
    mailer.sendMail({
      from,
      to: notifyTo,
      replyTo: lead.email,
      subject: `New ${TYPE_LABEL[lead.type] ?? lead.type} lead: ${lead.website || lead.email}`,
      text: details,
    }),
    mailer.sendMail({
      from,
      to: lead.email,
      replyTo: siteConfig.email,
      subject:
        lead.type === "audit"
          ? `Your free audit request is in · ${siteConfig.name}`
          : `We have your message · ${siteConfig.name}`,
      text: confirmationText(lead),
    }),
  ]);

  for (const r of results) {
    if (r.status === "rejected") console.error("lead email failed", r.reason);
  }
  return { sent: results.some((r) => r.status === "fulfilled") };
}
