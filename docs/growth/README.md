# Growth plan: implementation notes

How the *Anvilry Labs Traffic and Lead Growth Plan* (9 Dec 2026) maps onto this repo, plus what still has to happen outside the code.

## 1. One-time setup (do this first)

1. **Lead sheet + form backend.** Follow `lead-sheet-apps-script.js`, then set `LEAD_WEBHOOK_URL` in Vercel. Until it is set, every form falls back to opening the visitor's email app (the old behaviour), so no leads are lost in the meantime.
2. **Analytics.** GA4 (`G-TC4CR073C0`) and GTM (`GTM-KRQ2SS42`) now load on every page, not just the homepage. The old GA4 tag pointed at the wrong script URL, so GA4 was probably not recording. If the GTM container also has a GA4 Configuration tag, set `NEXT_PUBLIC_GA_ID=` (empty) to stop double counting.
3. **Mark these as key events in GA4:** `audit_request_submit`, `consultation_request_submit`, `contact_form_submit`, `generate_lead`, `email_link_click`, `pricing_guide_view`. Thank-you page views (`/thank-you/audit` and the others) work as backup conversion goals.
4. **Search Console + Bing.** Add the property, put the HTML-tag tokens in `NEXT_PUBLIC_GSC_VERIFICATION` / `NEXT_PUBLIC_BING_VERIFICATION` (or verify with DNS), then submit `https://www.anvilrylabs.com/sitemap.xml`. Use URL Inspection → Request indexing for the homepage and the new service pages.
5. **Booking calendar.** Set `NEXT_PUBLIC_BOOKING_URL` (Cal.com or Calendly, 20-minute slot). It appears on /contact, /free-audit and the thank-you pages.
6. **Profiles.** Add each profile URL to `siteConfig.sameAs` in `lib/site.ts` as it goes live (LinkedIn, Clutch, GoodFirms, Upwork, Shopify Partners, Crunchbase). Always spell it **Anvilry Labs**, with the tagline "Software, properly forged."

## 2. What is in the code

| Plan item | Where |
| --- | --- |
| GA4 + GTM on every page, UTM first/last-touch capture, mailto click tracking | `components/Analytics.tsx`, `lib/analytics.ts` |
| Lead endpoint → webhook/lead sheet, honeypot, mailto fallback | `app/api/lead/route.ts`, `lib/lead.ts` |
| Thank-you pages for each form (noindex) | `app/thank-you/[type]` |
| Inline audit form (name, email, URL) on the homepage, /free-audit, /work, every service, industry and journal page | `components/InlineAuditForm.tsx` |
| Audit turnaround stated ("within 2 working days") | `siteConfig.auditTurnaround` |
| Pricing guide promoted in the FAQ, consultation block and closing CTA, plus a view event | `app/page.tsx`, `lib/faqs.ts` |
| Organization, WebSite, Service, BreadcrumbList, FAQPage, Article schema | `app/layout.tsx`, page templates |
| 6 new service pages (Shopify dev, WooCommerce, migration, speed, GCC, multi-market) | `lib/services-commerce.ts` |
| /services/ecommerce retargeted to Shopify Plus, /services/findability to ecommerce SEO | `lib/services.ts` |
| Service template: who it's for, 3 problems, link to the six stages, testimonial, pricing, FAQ, audit form | `app/services/[slug]/page.tsx` |
| Homepage service rows now link to their pages | `app/page.tsx` |
| Industry pages: client quote + inline audit form | `app/industries/[slug]/page.tsx` |
| Case-study layout (client, problem, work, result, quote, CTA) | `lib/case-studies.ts`, `app/work/page.tsx` |
| Journal posts #1, #2, #4, #6, plus article FAQ schema and lists | `lib/journal-commerce.ts` |

## 3. Still to do (needs your input)

- **Case studies (2 by Day 30, 4 by Day 90).** Add entries to `lib/case-studies.ts`. Real numbers only, with client permission. /work shows them as soon as the array has entries.
- **"From" prices.** Each service has an optional `priceFrom` field. Until you set it, pages say "Fixed quote, agreed up front".
- **Check the price ranges in the Shopify cost post** (`how-much-does-a-shopify-store-cost`). They are typical market ranges. Change them to match how you actually quote.
- **Journal #3, #5, #7, #8.** #3 (speed fixes) needs before/after numbers from a real project. #5 (ecommerce SEO checklist) needs the downloadable checklist as its lead magnet. Add them to `lib/journal-commerce.ts` with the same shape.
- **PageSpeed check.** Run PageSpeed Insights on the homepage (hero video) and the top 3 service pages after deploying.

## 4. UTM conventions

Lowercase, hyphens, no spaces. Every link you control outside the site gets tagged.

| Channel | utm_source | utm_medium | utm_campaign | utm_content |
| --- | --- | --- | --- | --- |
| Outbound audit email | `outbound` | `email` | `audit-YYYY-MM` | `email-1` / `email-2` / `email-3` |
| Loom video description | `outbound` | `loom` | `audit-YYYY-MM` | store-slug |
| LinkedIn personal post | `linkedin` | `social` | `post-YYYY-MM-DD` | `before-after` / `lesson` / `case-study` |
| LinkedIn company page | `linkedin-company` | `social` | `post-YYYY-MM-DD` | as above |
| LinkedIn connection/DM | `linkedin` | `dm` | `audit-YYYY-MM` | |
| Directories | `clutch` / `goodfirms` / `upwork` / `shopify-partners` / `designrush` / `sortlist` | `directory` | `profile` | |
| Guest posts | site domain | `referral` | `guest-post` | article-slug |
| Paid retargeting (Day 45+) | `google` / `linkedin` | `cpc` | `retarget-audit` | ad-name |

Example: `https://www.anvilrylabs.com/free-audit?utm_source=outbound&utm_medium=email&utm_campaign=audit-2026-12&utm_content=email-3`

The site stores the first and the latest touch, and both go to the lead sheet with each submission.

## 5. Inbound nurture sequence (copy)

Set up in your email tool (Klaviyo or similar). Trigger it from a new `audit` row in the lead sheet (Zapier/Make) or add contacts by hand. Tag each contact with its `source`.

**Instantly: "We've got your request"**
> Subject: Your free audit for [website] is underway
>
> Hi [First name],
>
> Thanks for asking us to look at [website]. We'll check speed, technical SEO and the path to purchase on mobile, and send a written audit within 2 working days, with the fixes in priority order.
>
> If there's anything specific you want us to look at, just reply.
>
> [Your name], Anvilry Labs

**Within 2 working days: the audit**
> Subject: Your audit: [website]
>
> Hi [First name],
>
> Your audit is attached. The three changes with the most impact are:
> 1. [Finding + why it matters]
> 2. [Finding]
> 3. [Finding]
>
> Most of these are small changes. If you'd like to go through it together, reply and we'll find 20 minutes.

**Day 3 after the audit: case study**
> Subject: How [client description] fixed the same problem
>
> Hi [First name], one of the issues in your audit was [finding]. We fixed the same thing for [client description] last [month]: [result in one line]. The full story: [case study link]

**Day 7: consultation invite**
> Subject: 20 minutes on your audit?
>
> Hi [First name], happy to walk you through the audit and answer questions, with no pitch unless you ask for one. Pick a time here: [booking link]

**Day 14: pricing guide**
> Subject: What fixing [top finding] would cost
>
> Hi [First name], if you're budgeting for any of the fixes, our pricing guide explains how we quote, and why every quote is fixed before work starts: https://www.anvilrylabs.com/pricing-guide?utm_source=nurture&utm_medium=email&utm_campaign=audit-day-14

**Day 30: check-in**
> Subject: One quick tip for [website]
>
> Hi [First name], one thing worth checking this month: [one useful, specific tip]. Did you get a chance to act on any of the audit? Just reply, I read every one.

## 6. Weekly rhythm and KPIs

Follow sections 7 and 8 of the plan. Each Monday, pull from GA4 (sessions by channel, top landing pages, key events), Search Console (impressions, clicks, top queries) and the lead sheet (leads by source, stage). Review the targets at Day 30, around 8 January 2027.
