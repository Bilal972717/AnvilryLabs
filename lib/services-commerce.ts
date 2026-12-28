import type { ServicePage } from "@/lib/services";

/**
 * Commerce niche pages from the Traffic and Lead Growth Plan keyword map
 * (priorities 2, 3, 4, 6, 7 and 8). Each follows the plan's page template:
 * keyword H1, who it is for, three problems, process, proof, price framing,
 * FAQ and audit CTA.
 */
export const commerceServicePages: ServicePage[] = [
  {
    slug: "shopify-development",
    line: "Commerce",
    title: "Shopify development",
    metaTitle: "Shopify Developer & Shopify Plus Agency · Anvilry Labs",
    metaDescription:
      "Shopify developer and Shopify Plus agency for theme builds, Liquid, API integrations, Recharge, Klaviyo and Matrixify. US, UK, Dubai and GCC. Fixed scope, you own the code.",
    h1: "Shopify developer and Shopify Plus agency for stores that have outgrown their theme.",
    intro:
      "Hire a Shopify developer who scopes in writing and ships clean code. We are a small Shopify agency for store development on Shopify and Shopify Plus: custom themes and Liquid sections, API integrations, subscriptions with Recharge, Klaviyo flows and bulk data work with Matrixify. Every change is demoed on a preview theme and handed over with documentation, so your team can run the store without calling us for each edit.",
    audience: "Shopify and Shopify Plus brands in the US, UK, EU, Dubai and the GCC",
    audienceDetail:
      "For brands already selling on Shopify that need more than theme settings can give: custom sections, a faster storefront, a cleaner app stack, a Plus upgrade or a full theme rebuild. Also for agencies and in-house teams who need a reliable Shopify developer on call.",
    problems: [
      "A theme patched by several freelancers that now breaks whenever you edit it",
      "Too many apps injecting scripts, slowing every page and clashing with each other",
      "Merchandising, subscription or B2B ideas you cannot build because the theme editor does not allow them",
    ],
    sections: [
      {
        eyebrow: "Shopify store development",
        heading: "What we build on Shopify and Shopify Plus.",
        body: [
          "Most Shopify work falls into a handful of jobs. We scope each one separately, so you only pay for what the store needs.",
        ],
        list: [
          "Custom Online Store 2.0 themes and Liquid sections your team can edit",
          "Shopify Plus: checkout extensibility, Shopify Functions, Flow automations and B2B",
          "API integrations with ERPs, 3PLs, CRMs and custom back offices via the Admin and Storefront APIs",
          "Subscriptions with Recharge, including custom portals and bundle logic",
          "Klaviyo events, flows and on-site capture that match your store data",
          "Matrixify imports and exports for large catalogues, migrations and price updates",
          "Headless storefronts on Hydrogen when the theme genuinely cannot do the job",
        ],
      },
      {
        eyebrow: "Shopify Plus or standard",
        heading: "Do you need Shopify Plus?",
        body: [
          "Only if you need what it adds: checkout customisation, Shopify Functions for discounts and delivery rules, B2B price lists, Flow automation, more staff accounts or higher API limits. Many brands turning over seven figures do well on Advanced Shopify.",
          "We look at your order volume, checkout needs and roadmap, and tell you in writing whether the upgrade pays for itself. If it does not, we say so.",
        ],
      },
      {
        id: "dubai",
        eyebrow: "Shopify agency for Dubai and the GCC",
        heading: "Shopify development for brands in Dubai, the UAE and the GCC.",
        body: [
          "We build Shopify stores for the Gulf market and for UK, EU and US brands expanding into it: Arabic and English storefronts with proper right-to-left layouts, Shopify Markets for AED, SAR and other currencies, and the payment and delivery options Gulf shoppers expect.",
        ],
        list: [
          "Arabic and English themes with mirrored navigation, icons and typography, not just translated text",
          "Tabby, Tamara, Apple Pay and cash on delivery where they suit your business",
          "Shipping zones, duties and VAT-ready pricing for the UAE and Saudi Arabia",
          "Arabic and English SEO, including translated metadata and hreflang",
        ],
        links: [
          {
            href: "/web-development-dubai",
            label: "Web development in Dubai",
            body: "Websites, ecommerce and SEO for UAE brands.",
          },
        ],
      },
      {
        eyebrow: "Cost",
        heading: "What Shopify development costs.",
        body: [
          "Market prices for Shopify builds fall into three bands. Where your project sits depends on how custom the theme is, how many integrations it needs and how much data has to move.",
          "We quote a fixed price for the agreed scope before any work starts, and price changes before they are built.",
        ],
        list: [
          "Template-based store, set up and styled to your brand: roughly $3,000 to $10,000",
          "Customised theme with custom sections, integrations and a performance pass: roughly $10,000 to $40,000",
          "Fully custom or headless storefront: roughly $40,000 to $150,000 and up",
        ],
        links: [
          {
            href: "/journal/how-much-does-a-shopify-store-cost",
            label: "How much does a Shopify store cost?",
          },
        ],
      },
    ],
    process: [
      "Brief: store goals, current theme review and must-haves in writing",
      "Blueprint: sections, templates, apps and timeline with a fixed quote",
      "Forge: build on an unpublished preview theme with weekly demos",
      "Proof: speed, accessibility, cross-device and checkout QA",
      "Handover: publish, editor guide and a post-launch support window",
    ],
    deliverables: [
      "Custom or rebuilt Online Store 2.0 theme",
      "Reusable sections and blocks your team can edit",
      "App audit, removals and lightweight replacements",
      "Metafields and metaobjects for richer product content",
      "GA4 and conversion event tracking",
    ],
    stack: [
      "Liquid, JSON templates and theme app extensions",
      "Shopify CLI and a Git-based theme workflow",
      "Admin API, Storefront API and Hydrogen",
      "Recharge, Klaviyo, Matrixify, Flow and Functions",
    ],
    proof: [
      "Preview theme demos before anything goes live",
      "Changes quoted before they are built",
      "Theme code in your Git repository",
      "Named developer, reply within one working day",
    ],
    testimonialId: "kelvin-shopify-uk",
    faqs: [
      {
        q: "Should we hire a Shopify agency or a freelance Shopify developer?",
        a: "A freelancer can be cheaper for small, well-defined fixes. An agency gives you written scope, QA, cover when someone is away and a documented handover. We work like a small agency with a named developer, so you get both: one person who knows your store, and a process behind them.",
      },
      {
        q: "What is the difference between Shopify Plus and standard Shopify?",
        a: "Plus adds checkout extensibility, Shopify Functions, Flow, B2B features, more staff accounts and higher API limits, at a higher monthly fee. Standard plans suit most stores. We tell you in writing whether Plus pays for itself.",
      },
      {
        q: "Can you work on our existing theme rather than starting again?",
        a: "Yes. We review the current theme first. If it is sound we extend it; if every change is a fight, we explain why a rebuild would cost less over a year and let you decide.",
      },
      {
        q: "Do you integrate Recharge, Klaviyo and other apps?",
        a: "Yes. Recharge subscriptions, Klaviyo events and flows, reviews, search and ERP or 3PL connections are common parts of our scope. We also remove apps that cost more in speed than they earn.",
      },
      {
        q: "Do you work with brands in Dubai and the GCC?",
        a: "Yes. We build Arabic and English stores with right-to-left layouts, Gulf payment options such as Tabby and Tamara, and Shopify Markets for selling across the UAE, Saudi Arabia and the wider GCC.",
      },
      {
        q: "Will the store go offline while you work?",
        a: "No. We build on an unpublished preview theme. You review it on real devices, then we publish when you approve.",
      },
      {
        q: "Who owns the theme code?",
        a: "You do. The code lives in your store and your Git repository, with documentation for whoever works on it next.",
      },
      {
        q: "How do you price Shopify work?",
        a: "Fixed quotes for scoped projects, agreed before we start. Small fixes can be bundled into a block of hours. The pricing guide explains what moves the number.",
      },
    ],
    relatedArticles: [
      "how-much-does-a-shopify-store-cost",
      "shopify-vs-woocommerce",
    ],
    relatedServices: ["shopify-migration", "shopify-speed-optimization", "ecommerce-seo"],
    markets: ["US", "GB", "EU", "AE", "SA"],
  },
  {
    slug: "woocommerce-development",
    line: "Commerce",
    title: "WooCommerce development",
    metaTitle: "WooCommerce Developers for Hire · Anvilry Labs",
    metaDescription:
      "WooCommerce developers for hire: custom stores, plugin clean-ups, speed fixes, integrations and WordPress development. Fixed scope and full code ownership.",
    h1: "WooCommerce developers for hire, for stores that need to grow up.",
    intro:
      "Hire a WooCommerce developer through a WordPress development agency that scopes in writing. We build and repair WooCommerce stores: custom themes, plugin clean-ups, checkout changes, integrations and speed work. You keep the control and ownership that made you choose WordPress, without the fragility that often comes with it.",
    audience: "WooCommerce stores in the US, UK and EU",
    audienceDetail:
      "For businesses that sell on WooCommerce and want to stay there: subscription brands, B2B sellers with custom pricing rules, and content-heavy stores where WordPress is the right fit. If moving to Shopify would serve you better, we will say so.",
    problems: [
      "A slow store weighed down by dozens of overlapping plugins and a heavy page builder",
      "Updates you are afraid to run because the last one broke checkout",
      "Tracking that does not match real orders, so you cannot trust your numbers",
    ],
    process: [
      "Brief: store audit, plugin inventory and goals",
      "Blueprint: what to keep, replace or rebuild, with a fixed quote",
      "Forge: work on a staging copy with demos you can click",
      "Proof: checkout, payments, speed and update testing",
      "Handover: documentation, update plan and optional care",
    ],
    deliverables: [
      "Custom or rebuilt WooCommerce theme",
      "Plugin audit with removals and safer replacements",
      "Checkout, shipping and payment customisation",
      "CRM, ERP or fulfilment integrations",
      "GA4 ecommerce tracking that matches orders",
    ],
    stack: [
      "WordPress, WooCommerce and block themes",
      "Custom plugins in PHP where off-the-shelf falls short",
      "Staging, backups and version control",
      "Caching, CDN and image optimisation",
    ],
    proof: [
      "Staging site for every change",
      "Written scope before production",
      "Update and backup plan at handover",
      "You own the code and the hosting account",
    ],
    testimonialId: "rc-design-ga4",
    faqs: [
      {
        q: "Should we stay on WooCommerce or move to Shopify?",
        a: "It depends on how much control you need, who maintains the store and how you sell. Our Shopify vs WooCommerce guide sets out five questions that usually settle it.",
      },
      {
        q: "Can you fix a store another developer built?",
        a: "Yes. We start with an audit of the theme, plugins and hosting, then list fixes in order of risk and impact.",
      },
      {
        q: "Do you handle hosting and updates?",
        a: "We can, as an optional monthly care plan. Or we hand over a written update routine for your team.",
      },
      {
        q: "Can you make our WooCommerce store faster?",
        a: "Usually, yes. Plugin bloat, unoptimised images and cheap hosting are the common causes. See our speed optimization service for how we measure and fix it.",
      },
      {
        q: "How do you price WooCommerce work?",
        a: "Fixed quotes for scoped projects, agreed in writing before work starts. Changes are quoted before they are built.",
      },
    ],
    relatedArticles: ["shopify-vs-woocommerce", "ecommerce-speed-and-conversion"],
    relatedServices: ["shopify-migration", "shopify-speed-optimization", "ecommerce-seo"],
    markets: ["US", "GB", "EU"],
  },
  {
    slug: "shopify-migration",
    line: "Commerce",
    title: "Shopify migration",
    metaTitle: "Shopify Migration Agency: Fixed-Scope Moves · Anvilry Labs",
    metaDescription:
      "Shopify migration agency for small and mid-size stores. Fixed-scope moves from WooCommerce, Magento, BigCommerce, Wix and Squarespace with full 301 redirects and SEO protection.",
    h1: "Shopify migration without losing your products, customers or rankings.",
    intro:
      "We are a Shopify migration agency for small and mid-size stores. We move you from WooCommerce, Magento, BigCommerce, Wix, Squarespace or a custom platform at a fixed scope: products, customers, order history and URLs come with you, and a full 301 redirect map protects the search traffic you have already earned.",
    audience: "Stores moving to Shopify in the US and UK",
    audienceDetail:
      "For stores that have outgrown their current platform, or are tired of maintaining it. Shopify migration services suit brands with an established catalogue and search traffic worth protecting, where a botched move would cost real revenue, but who do not need an enterprise budget.",
    problems: [
      "Fear of losing rankings and revenue when every URL changes",
      "Product data, variants and customer records that do not map cleanly to Shopify",
      "A migration that drags on because nobody owns the plan",
    ],
    sections: [
      {
        eyebrow: "Shopify migration from WooCommerce",
        heading: "WooCommerce to Shopify.",
        body: [
          "The most common move we make. WooCommerce products, variations, categories, customers and orders map well to Shopify, but plugins often hide data in custom fields: subscriptions, bundles, product add-ons, reviews and B2B pricing all need a plan of their own.",
          "WordPress blog posts and pages can come across too, or stay on WordPress under a subdomain if your content team prefers it.",
        ],
        links: [
          {
            href: "/journal/woocommerce-to-shopify-migration-checklist",
            label: "Shopify migration checklist",
          },
        ],
      },
      {
        eyebrow: "Magento and BigCommerce",
        heading: "Magento (Adobe Commerce) and BigCommerce to Shopify.",
        body: [
          "Magento stores tend to have deep catalogues, configurable products and custom attributes. We map attributes to Shopify metafields and options, and move customer groups to tags or B2B companies on Plus. BigCommerce data is cleaner to export, but option sets and custom fields still need mapping.",
        ],
      },
      {
        eyebrow: "Wix, Squarespace and custom builds",
        heading: "Wix, Squarespace and custom platforms to Shopify.",
        body: [
          "Smaller platforms export less, so we combine their exports with crawls and, where needed, scripts. For custom-built stores we work from a database export or API. The process is the same; only the data map changes.",
        ],
      },
      {
        eyebrow: "301 redirects",
        heading: "Every indexed URL gets a redirect.",
        body: [
          "Before we touch anything we crawl the old store and pull every URL that has traffic or links from Search Console and analytics. Each one is mapped to its new Shopify URL and loaded as a 301 redirect, then tested before and after launch.",
        ],
      },
      {
        eyebrow: "SEO",
        heading: "Will I lose SEO when I migrate to Shopify?",
        body: [
          "A short dip is common after any migration while Google recrawls. A complete redirect map, matching titles and descriptions, the same internal links and a faster theme keep it small and short. Lasting losses usually come from skipped redirects, deleted content or changed page targeting.",
          "We record a traffic and rankings baseline before the move and watch Search Console daily for 30 days after launch.",
        ],
      },
      {
        eyebrow: "Cost",
        heading: "What a Shopify migration costs.",
        body: [
          "Enterprise migrations are often quoted at $35,000 to over $100,000. Small and mid-size stores rarely need that. The price depends on catalogue size, how many integrations and apps need replacing, whether the theme is rebuilt or adapted, and how much order history moves.",
          "We quote a fixed price once we have seen your data and integrations, so you know the full cost before we start.",
        ],
      },
    ],
    process: [
      "Brief: platform audit, data inventory and traffic baseline",
      "Blueprint: data map, URL and redirect plan, launch date",
      "Forge: theme build and test imports on a development store",
      "Proof: data checks, redirect testing and a launch rehearsal",
      "Handover: go-live, Search Console monitoring for 30 days",
    ],
    deliverables: [
      "Products, variants, images and collections migrated",
      "Customers and order history imported",
      "Full 301 redirect map for every indexed URL",
      "Metadata, sitemap and Search Console updated",
      "Launch-day checklist and 30-day monitoring",
    ],
    stack: [
      "Shopify Admin API and bulk import tools",
      "Matrixify or custom scripts where tools fall short",
      "Crawl data and Search Console for the URL inventory",
      "Redirect testing before and after launch",
    ],
    proof: [
      "Traffic baseline recorded before we start",
      "Every redirect tested before go-live",
      "Written launch plan with a rollback route",
      "30 days of post-launch monitoring",
    ],
    testimonialId: "sky-shopify-landing",
    faqs: [
      {
        q: "How much does a Shopify migration cost?",
        a: "Enterprise migrations are often quoted at $35,000 or more. Small and mid-size stores usually cost far less. We quote a fixed price once we have seen your catalogue, integrations and order history.",
      },
      {
        q: "Will we lose our Google rankings?",
        a: "A short dip is common after any migration. A complete redirect map, matching metadata and a fast new theme keep it small and short. Skipping redirects is what causes lasting losses.",
      },
      {
        q: "How long does a migration take?",
        a: "It depends on catalogue size, integrations and the theme. We agree a launch date in Blueprint and plan around your trading calendar, avoiding peak sales periods.",
      },
      {
        q: "Can customers keep their accounts and passwords?",
        a: "Customer records and order history migrate. Passwords cannot be moved between platforms for security reasons, so we set up an account invitation email for a smooth reactivation.",
      },
      {
        q: "Do you migrate from platforms other than WooCommerce?",
        a: "Yes: Magento, BigCommerce, Squarespace, Wix and custom builds. The data map changes; the process does not.",
      },
      {
        q: "What happens to our blog and content pages?",
        a: "We move them to Shopify with redirects, or keep a WordPress blog running on a subdomain if that suits your team. Either way the URLs are mapped and nothing is dropped.",
      },
      {
        q: "Do we need a new theme to migrate?",
        a: "Not always. Some brands launch on a lightly adapted theme and redesign later. A migration is often the cheapest moment to fix speed and structure, so we give you both options with prices.",
      },
      {
        q: "What does a migration agency do that an app cannot?",
        a: "Import apps move standard data well. They do not plan redirects, map custom fields, replace plugins, rebuild templates or watch your rankings after launch. That is the work we own.",
      },
    ],
    relatedArticles: [
      "woocommerce-to-shopify-migration-checklist",
      "how-to-launch-without-losing-traffic",
    ],
    relatedServices: ["shopify-development", "woocommerce-development", "ecommerce-seo"],
    markets: ["US", "GB"],
  },
  {
    slug: "shopify-speed-optimization",
    line: "Commerce",
    title: "Shopify speed optimization",
    metaTitle: "Shopify Speed Optimization Service · Anvilry Labs",
    metaDescription:
      "Shopify speed optimization service that fixes Core Web Vitals on real mobile visits, with before and after numbers. WooCommerce stores too.",
    h1: "Shopify speed optimization that shows up in real visits.",
    intro:
      "Our Shopify speed optimization service finds what is slowing your store, fixes it in priority order and proves the change with before and after numbers. The focus is on the pages shoppers actually use, on mobile, measured with Core Web Vitals rather than a vanity score. We do the same for WooCommerce.",
    sections: [
      {
        eyebrow: "Core Web Vitals",
        heading: "What we fix, and how we prove it.",
        body: [
          "Every engagement starts with a baseline: field data from the Chrome UX Report for your homepage, a collection page and a product page, plus lab traces that show what blocks each one. We fix in order of impact on the three Core Web Vitals and re-measure the same pages afterwards.",
        ],
        list: [
          "LCP (loading): hero images, fonts, render-blocking apps and slow server responses",
          "INP (responsiveness): heavy scripts, chat widgets and app code that blocks taps",
          "CLS (stability): late-loading banners, reviews and images without dimensions",
        ],
      },
      {
        eyebrow: "Before and after",
        heading: "You get the numbers, not just a score.",
        body: [
          "The report shows LCP, INP and CLS for each page before and after, in lab tests straight away and in field data as Google’s 28-day window updates. Each fix is listed with what it changed, so you can see where the time went.",
        ],
      },
    ],
    audience: "Shopify and WooCommerce stores in the US and UK",
    audienceDetail:
      "For stores where mobile visitors bounce, ad costs keep rising or Search Console flags poor Core Web Vitals. Especially useful before a big sale or after years of adding apps.",
    problems: [
      "Product and collection pages that take several seconds to become usable on mobile",
      "Apps, tracking pixels and chat widgets loading on every page whether needed or not",
      "Hero videos, sliders and oversized images pushing LCP past the good threshold",
    ],
    process: [
      "Measure: field data from Chrome UX Report and lab traces",
      "Prioritise: fixes ranked by impact on LCP, INP and CLS",
      "Fix: images, fonts, scripts, apps and theme code",
      "Verify: before and after numbers on the same pages",
      "Guard: a short list of rules so speed does not slip again",
    ],
    deliverables: [
      "Speed audit with fixes in priority order",
      "Image, font and media optimisation",
      "Third-party script and app clean-up",
      "Theme code fixes for render-blocking and layout shift",
      "Before and after report with field data",
    ],
    stack: [
      "PageSpeed Insights, CrUX and Search Console",
      "Chrome DevTools performance traces",
      "Shopify theme inspector and Liquid profiling",
      "WebPageTest for real-device comparisons",
    ],
    proof: [
      "Baseline measured before any change",
      "Field data, not only lab scores",
      "Fixes listed with expected impact",
      "Free speed and SEO audit to start",
    ],
    testimonialId: "kelvin-shopify-uk",
    faqs: [
      {
        q: "Can you guarantee a 100 PageSpeed score?",
        a: "No, and a lab score is not the goal. We target Core Web Vitals in the good range for real visitors, which is what affects sales and search.",
      },
      {
        q: "Do I need to remove my apps?",
        a: "Not always. Many apps can load only where needed, or be replaced with a few lines of theme code. We list each app with its cost and a recommendation.",
      },
      {
        q: "How soon will we see results?",
        a: "Lab improvements show immediately. Field data in Search Console updates over a rolling 28 days, so allow about a month to see the full picture.",
      },
      {
        q: "Will this change how my store looks?",
        a: "Usually not. Most fixes are invisible. Where a design element is the problem, such as an autoplay hero video, we suggest options and you decide.",
      },
      {
        q: "Where do I start?",
        a: "With the free audit. It includes a speed snapshot of your homepage and a product page, with the top fixes listed first.",
      },
    ],
    relatedArticles: [
      "ecommerce-speed-and-conversion",
      "core-web-vitals-for-business-owners",
    ],
    relatedServices: ["shopify-development", "ecommerce-seo", "woocommerce-development"],
    markets: ["US", "GB"],
  },
  {
    slug: "ecommerce-seo",
    line: "Findability",
    title: "Ecommerce SEO",
    metaTitle: "Ecommerce SEO Agency for Shopify & WooCommerce · Anvilry Labs",
    metaDescription:
      "Ecommerce SEO agency for Shopify and WooCommerce stores: technical SEO audits, collection and product page SEO, structured data, speed and migrations.",
    h1: "Ecommerce SEO agency for Shopify and WooCommerce stores.",
    intro:
      "Ecommerce SEO services for stores whose collection and product pages should rank but do not. We fix the technical side first (indexing, duplicates, structured data and speed), then shape collection and product content around what buyers actually search for. Shopify SEO, WooCommerce SEO and migrations are most of our work.",
    audience: "Shopify and WooCommerce stores in the US and UK",
    audienceDetail:
      "For product brands with a catalogue worth finding: stores that rely on paid ads and want organic sales, stores planning a migration or redesign, and teams who have been sold monthly SEO reports that never changed anything.",
    problems: [
      "Collection and product pages that are not indexed, or compete with filtered and tagged duplicates",
      "No product structured data, so listings show no price, stock or reviews in search",
      "Category copy written for the brand, not for what buyers type into Google",
    ],
    sections: [
      {
        eyebrow: "Technical SEO audit",
        heading: "Technical SEO audit for ecommerce.",
        body: [
          "We crawl the store the way Google does and compare it with Search Console. The audit lists every issue with its impact and the fix, highest impact first. You can start with the free version.",
        ],
        list: [
          "Indexing and crawl budget: filters, tags, pagination and parameter URLs",
          "Duplicate products and collections, canonicals and internal linking",
          "Product, offer, review and breadcrumb structured data",
          "Core Web Vitals on collection and product templates",
        ],
        links: [{ href: "/free-audit", label: "Get a free technical SEO audit" }],
      },
      {
        eyebrow: "Shopify SEO",
        heading: "Shopify SEO.",
        body: [
          "Shopify handles the basics, but its defaults create duplicate product URLs inside collections, thin tag pages and app-heavy templates. We fix theme-level linking and canonicals, clean up tag and filter indexing, add complete product schema and write collection content that targets buyer searches.",
        ],
      },
      {
        eyebrow: "WooCommerce SEO",
        heading: "WooCommerce SEO.",
        body: [
          "WooCommerce gives you full control, which also means plugins, attribute archives and page builders can create thousands of low-value URLs. We tidy indexing, consolidate SEO plugins, fix schema output and speed up category templates.",
        ],
      },
      {
        eyebrow: "Migrations",
        heading: "SEO for store migrations and redesigns.",
        body: [
          "Most lasting ranking losses happen at launch. We map every indexed URL to its new home, keep titles and internal links intact, and watch Search Console daily for 30 days after go-live.",
        ],
        links: [{ href: "/services/shopify-migration", label: "Shopify migration" }],
      },
    ],
    process: [
      "Baseline: Search Console, analytics and a full crawl",
      "Audit: technical issues ranked by impact, with fixes",
      "Keyword map: collection and product targets by buyer intent",
      "Fix: theme, schema, indexing and content changes",
      "Report: monthly numbers in plain language with next actions",
    ],
    deliverables: [
      "Technical SEO audit with priorities",
      "Collection and product keyword map",
      "Structured data for products, offers and breadcrumbs",
      "Indexing, canonical and internal linking fixes",
      "Monthly report: queries, clicks, revenue from organic",
    ],
    stack: [
      "Search Console and GA4 ecommerce data",
      "Crawlers and log-based indexing checks",
      "Shopify and WooCommerce theme code",
      "Core Web Vitals field data",
    ],
    proof: [
      "Free written audit before any commitment",
      "Fixes ranked by impact, not volume of tasks",
      "We implement, not only recommend",
      "Reports tied to organic revenue, not just rankings",
    ],
    testimonialId: "rc-design-ga4",
    faqs: [
      {
        q: "What does an ecommerce SEO agency do?",
        a: "Fixes how search engines crawl and understand the store, then makes collection and product pages match what buyers search for. Good ecommerce SEO is mostly technical and template work, not blog volume.",
      },
      {
        q: "Do you do Shopify SEO and WooCommerce SEO?",
        a: "Yes, both. Most of our ecommerce SEO work is on Shopify and WooCommerce, including theme changes, schema and indexing fixes.",
      },
      {
        q: "What is in a technical SEO audit?",
        a: "Indexing and crawl issues, duplicate URLs, canonicals, structured data, internal linking and Core Web Vitals, each with its impact and fix. The free audit covers the highest-impact items for your homepage, a collection and a product page.",
      },
      {
        q: "How long until we see results?",
        a: "Technical fixes can show in Search Console within weeks. Ranking gains for competitive collection terms usually take three to six months. We report on what moved each month.",
      },
      {
        q: "Do you write product and collection content?",
        a: "Yes, for priority collections and templates for product descriptions. We do not sell volume blogging.",
      },
      {
        q: "How is ecommerce SEO priced?",
        a: "As a fixed-price audit and fix project, or a monthly retainer with agreed deliverables. Start with the free audit and we will recommend which fits.",
      },
    ],
    relatedArticles: [
      "technical-seo-audit-checklist",
      "ecommerce-speed-and-conversion",
    ],
    relatedServices: ["shopify-speed-optimization", "shopify-migration", "findability"],
    markets: ["US", "GB"],
  },
];
