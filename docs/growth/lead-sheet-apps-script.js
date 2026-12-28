/**
 * Lead sheet webhook for anvilrylabs.com
 *
 * 1. Create a Google Sheet called "Anvilry Labs leads". Rename the first tab to "Leads".
 * 2. Extensions → Apps Script. Paste this file. Save.
 * 3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL into LEAD_WEBHOOK_URL (Vercel env + .env.local). Redeploy the site.
 * 5. Optional: set NOTIFY_EMAIL below to get an email for every new lead.
 *
 * Columns match the growth plan's lead sheet (date, source, company, platform,
 * stage, value) plus the form fields and first/last touch attribution.
 */

const SHEET_NAME = "Leads";
const NOTIFY_EMAIL = ""; // e.g. your inbox; leave empty to skip

const COLUMNS = [
  "date",
  "type",
  "stage",
  "source",
  "name",
  "email",
  "website",
  "platform", // fill in by hand: Shopify / WooCommerce / other
  "value", // fill in by hand: estimated project value
  "focus",
  "message",
  "page",
  "first_utm_source",
  "first_utm_medium",
  "first_utm_campaign",
  "first_referrer",
  "first_landing_page",
  "last_utm_source",
  "last_utm_medium",
  "last_utm_campaign",
  "last_utm_content",
  "last_referrer",
  "last_landing_page",
];

function doPost(e) {
  const lead = JSON.parse(e.postData.contents);
  const sheet =
    SpreadsheetApp.getActive().getSheetByName(SHEET_NAME) ||
    SpreadsheetApp.getActive().insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
  sheet.appendRow(COLUMNS.map((key) => lead[key] || ""));

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: `New ${lead.type} lead: ${lead.website || lead.email}`,
      body: COLUMNS.map((k) => `${k}: ${lead[k] || ""}`).join("\n"),
    });
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
