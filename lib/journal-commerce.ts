import type { JournalArticle } from "@/lib/journal";

/**
 * Posts from the growth plan's content calendar (#1, #2, #4, #6).
 * Each answers one buyer question and ends with the free audit CTA
 * (added by the article template).
 */
export const commerceArticles: JournalArticle[] = [
  {
    slug: "how-much-does-a-shopify-store-cost",
    title: "How much does a Shopify store cost to build in 2026?",
    metaTitle: "Shopify store cost in 2026 · Anvilry Labs",
    metaDescription:
      "What a Shopify store costs to build in 2026: template, customised and fully custom ranges, the hidden costs most quotes leave out, and what drives the price.",
    date: "2026-12-08",
    author: "Anvilry Labs",
    serviceSlug: "shopify-development",
    relatedServices: ["ecommerce", "shopify-migration"],
    summary:
      "A Shopify store can cost a few thousand dollars or well into six figures. The number depends on how much of the store is unique, how much data you are bringing with you, and what has to connect to it. Here is how the ranges break down, and the costs most quotes forget.",
    sections: [
      {
        heading: "The short answer",
        body: [
          "Most Shopify builds fall into one of three bands. These are typical market ranges for agency work in the US, UK and EU in 2026, quoted in US dollars. Freelancers can be cheaper and large agencies more expensive, but the shape is the same everywhere.",
        ],
        list: [
          "Template-based store: roughly $3,000 to $10,000. A premium theme from the Shopify Theme Store, set up and styled to your brand, with your products loaded and the basics configured.",
          "Customised theme: roughly $10,000 to $40,000. A theme used as a starting point, with custom sections, templates and features built on top, plus integrations and a proper performance pass.",
          "Fully custom or headless: roughly $40,000 to $150,000 and up. A theme built from scratch, or a separate front end using Shopify's Storefront API, for brands with unusual requirements and the budget to maintain them.",
        ],
        after: [
          "If someone quotes far below these ranges, ask what is left out. If someone quotes far above, ask what you are getting that a simpler build would not give you.",
        ],
      },
      {
        heading: "What you get in each band",
        body: [
          "A template-based store is the right choice more often than agencies like to admit. Shopify's better themes are fast, accessible and well tested. If your catalogue is straightforward and your brand can live inside a good theme's layout options, this is money well spent. The work is mostly configuration, content and care: navigation, collections, product data, shipping, taxes, payments, policies and testing.",
          "A customised theme suits most growing brands. You keep the reliability of a proven theme, but add what makes your store sell: richer product pages built on metafields, bundles, a size guide that actually helps, landing page sections your marketing team can assemble without a developer. This band usually includes a few integrations, such as reviews, email and subscriptions, and a speed pass to undo the damage those apps tend to do.",
          "Fully custom work is for brands where the store itself is a competitive advantage, or where the requirements simply do not fit a theme: complex configurators, B2B portals with account-specific catalogues, content-heavy experiences or multiple brands on one back end. Headless builds add flexibility but also add a second system to host, monitor and pay for. Choose it for a reason, not for prestige.",
        ],
      },
      {
        heading: "The hidden costs most quotes leave out",
        body: [
          "The build quote is only part of what the store will cost you in its first year. These are the lines that surprise people most often:",
        ],
        list: [
          "Shopify's own subscription. Plans range from a modest monthly fee on Basic to several thousand dollars a month on Shopify Plus. Check Shopify's pricing page for current figures, and remember transaction fees if you use a third-party payment provider.",
          "Apps. Reviews, subscriptions, search, loyalty, upsells and email often add $100 to $500 a month between them. Each app is also a script on your storefront, so more apps usually means a slower store.",
          "Migration. Moving products, customers, orders and URLs from another platform is real work. Budget for it separately and insist on a 301 redirect plan.",
          "Content. Product photography, descriptions and page copy are frequently the reason a launch slips. If they are not ready, someone has to produce them.",
          "Ongoing care. Theme updates, app changes, new landing pages and small fixes. Some brands use a monthly retainer, others buy blocks of hours. Either is fine, as long as it is planned.",
        ],
      },
      {
        heading: "What actually drives the price",
        body: [
          "When we scope a Shopify build, a handful of questions decide most of the number:",
        ],
        list: [
          "How many unique templates do you need? Homepage, collection, product, landing pages and content pages each take design and build time. Ten variations of a product page cost more than one flexible one.",
          "What has to connect? ERP, inventory, 3PL, CRM, accounting and marketplace feeds are where timelines stretch. Each integration needs mapping, testing and error handling.",
          "How many markets and languages? Selling in several currencies and languages with Shopify Markets is far easier than it was, but translations, pricing rules, duties and international SEO still need setting up.",
          "What custom features do you need? Product configurators, bundles, gated wholesale pricing or a custom checkout on Plus all add engineering work.",
          "How much data is moving? A 50-product catalogue with no history is quick. Ten thousand SKUs with variants, customer accounts and years of orders is a project in its own right.",
        ],
      },
      {
        heading: "How to compare quotes fairly",
        body: [
          "Two quotes for the same store can differ by a factor of three and both be honest. Usually they are quoting different things. Before comparing numbers, make sure each quote answers the same questions.",
        ],
        list: [
          "Is the scope written down, page by page and feature by feature?",
          "Who owns the theme code and the store when the project ends?",
          "Are apps, migration and content included, or assumed to be yours?",
          "Is there a speed target, and how will it be measured?",
          "What happens when you want to change something mid-build?",
          "Is there a support window after launch, and what does it cover?",
        ],
        after: [
          "A cheaper quote that leaves out migration, redirects and testing is not cheaper. It just moves the cost to after launch, when it is harder to fix.",
        ],
      },
      {
        heading: "How Anvilry Labs quotes Shopify work",
        body: [
          "We start with a short brief: what you sell, where, how much data you have and what has to connect. From that we write a Blueprint with the scope, timeline, risks and a fixed price for that scope. Nothing is built until you agree it in writing.",
          "If something changes during the build, we quote the change before we make it, so the final invoice matches what you agreed. You own the theme code, the store and every asset at handover, and you get documentation so your team, or any other developer, can carry on without us.",
          "If you want a rough sense of budget before talking to anyone, our pricing guide explains the levers in more detail. If you already have a store and want to know what it would take to improve it, the free audit is the faster route: we will look at speed, SEO and structure and list the highest-impact fixes first.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Shopify cheaper than WooCommerce?",
        a: "Upfront, often yes, because hosting, security and updates are included. Over several years it depends on apps, transaction fees and how much custom work you need. Our Shopify vs WooCommerce guide compares total cost in more detail.",
      },
      {
        q: "Do I need Shopify Plus?",
        a: "Only if you need what it adds, such as checkout customisation, Shopify Functions, B2B features or very high order volume. Many successful brands run on standard plans.",
      },
      {
        q: "How long does a Shopify build take?",
        a: "A template-based store can launch in a few weeks once content is ready. Customised builds usually take one to three months, and fully custom projects longer. Content readiness is the most common cause of delay.",
      },
    ],
  },
  {
    slug: "shopify-vs-woocommerce",
    title: "Shopify vs WooCommerce: which is right for your business?",
    metaTitle: "Shopify vs WooCommerce in 2026 · Anvilry Labs",
    metaDescription:
      "Shopify vs WooCommerce compared on ownership, hosting, security, three-year cost, scalability and international selling, with five questions to help you decide.",
    date: "2026-12-15",
    author: "Anvilry Labs",
    serviceSlug: "ecommerce",
    relatedServices: ["shopify-development", "woocommerce-development", "shopify-migration"],
    summary:
      "Shopify trades some control for a platform that runs itself. WooCommerce gives you full control, and full responsibility. Neither is better in general. One is usually better for you, and five questions will tell you which.",
    sections: [
      {
        heading: "The short answer",
        body: [
          "Choose Shopify if you want to spend your time selling rather than maintaining software, your catalogue and checkout fit common patterns, and you value reliability over total control.",
          "Choose WooCommerce if you need deep control over data, checkout logic or content, you already run a strong WordPress site, or you have reliable technical help for hosting, updates and security.",
          "We build on both, so we have no reason to push either. What follows is how we explain the trade-offs to clients.",
        ],
      },
      {
        heading: "Ownership and control",
        body: [
          "WooCommerce is open-source software running on WordPress, on a server you choose. You own the code, the database and the hosting account. You can change anything, including the checkout, and move hosts whenever you like.",
          "Shopify is a hosted platform. You own your data, your theme code and your brand, and you can export products, customers and orders. But the core platform, the checkout and the server are Shopify's. You customise within the limits it sets, which are generous on Plus and tighter on standard plans.",
          "For most brands, Shopify's limits are not a problem. For a few, such as complex B2B pricing, unusual product logic or strict data residency needs, they are a deciding factor.",
        ],
      },
      {
        heading: "Hosting, security and maintenance",
        body: [
          "This is where the platforms differ most in day-to-day life.",
          "On Shopify, hosting, security patches, PCI compliance, uptime and scaling for traffic spikes are handled for you. A Black Friday rush is Shopify's problem, not yours.",
          "On WooCommerce, they are your responsibility, or your developer's. WordPress core, WooCommerce and every plugin need regular updates, and updates occasionally break things. You need good hosting, backups, a staging site and someone who knows what to do when a plugin update takes checkout down at 9pm on a Friday.",
          "None of this is hard for a capable team. But it is ongoing work, and it should be in your budget.",
        ],
      },
      {
        heading: "Total cost over three years",
        body: [
          "Comparing the monthly price of Shopify with free WooCommerce software is misleading. A fair comparison looks at everything you will pay over a few years.",
        ],
        list: [
          "Shopify: platform subscription, app subscriptions, any transaction fees for third-party payment gateways, theme purchase or build, and development for changes.",
          "WooCommerce: hosting suited to ecommerce, premium plugin licences renewed yearly, security and backup tools, theme purchase or build, development for changes, and maintenance time for updates and fixes.",
        ],
        after: [
          "In our experience the totals are often closer than people expect. Shopify front-loads predictability; WooCommerce can be cheaper when you have in-house skills, and more expensive when every update needs a paid developer. Price out both with your own catalogue, apps and traffic before deciding.",
        ],
      },
      {
        heading: "Scalability and international selling",
        body: [
          "Both platforms run very large stores. The difference is who does the scaling. Shopify absorbs traffic and order volume without you thinking about servers. WooCommerce scales well with the right hosting, caching and database tuning, which costs money and expertise.",
          "For international selling, Shopify Markets lets one store sell in several currencies and languages, with local pricing, duties at checkout and per-market domains or subfolders. WooCommerce can do all of this through plugins, with more flexibility and more pieces to keep in sync.",
          "If you plan to sell across the UK, EU and GCC, Shopify's built-in tools usually save significant setup and maintenance time. If you need country-specific checkout logic that Shopify does not support, WooCommerce gives you the freedom to build it.",
        ],
      },
      {
        heading: "When each is the better choice",
        body: ["Shopify tends to win when:"],
        list: [
          "You want the store to run reliably without a developer on call.",
          "You sell physical products with standard checkout and shipping needs.",
          "You plan to sell in several countries from one store.",
          "Your team is commercial rather than technical.",
        ],
        after: [
          "WooCommerce tends to win when you need full control of checkout and data, your business is content-led and WordPress is already central, you sell with complex rules such as custom B2B pricing or bookings, or you have dependable technical support in place.",
        ],
      },
      {
        heading: "Five questions that usually decide it",
        body: [
          "Answer these honestly, ideally with whoever will run the store day to day.",
        ],
        list: [
          "Who will maintain the store? If the answer is nobody technical, lean towards Shopify.",
          "Does your checkout or pricing logic go beyond the standard? If it is truly unusual, WooCommerce or Shopify Plus.",
          "How important is owning the whole stack? If it is a hard requirement, WooCommerce.",
          "Will you sell in several countries within two years? If yes, Shopify Markets is a strong argument.",
          "What does your three-year budget look like, including maintenance? Price both properly before deciding.",
        ],
        ordered: true,
        after: [
          "If you are already on one platform and wondering about the other, the switch is a project, not a weekend. Our WooCommerce to Shopify migration checklist covers what it involves.",
        ],
      },
      {
        heading: "Get a second opinion",
        body: [
          "If you are still undecided, book a free consultation. We will ask about your catalogue, team and plans and recommend a platform in writing, with the reasons. If you already have a store, the free audit will show how it performs today, which is useful evidence either way.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is WooCommerce free?",
        a: "The plugin is free. Hosting, premium extensions, security tools and maintenance are not, so the real cost depends on your setup.",
      },
      {
        q: "Can I move from WooCommerce to Shopify later?",
        a: "Yes. Products, customers, orders and URLs can all be migrated, with redirects to protect search rankings. Plan it as a proper project.",
      },
      {
        q: "Which is better for SEO?",
        a: "Both can rank well. WooCommerce offers more control over URLs and markup; Shopify handles speed and technical basics with less effort. Content, structure and site speed matter more than the platform.",
      },
    ],
  },
  {
    slug: "woocommerce-to-shopify-migration-checklist",
    title: "WooCommerce to Shopify migration: checklist and pitfalls",
    metaTitle: "WooCommerce to Shopify migration checklist · Anvilry Labs",
    metaDescription:
      "A practical WooCommerce to Shopify migration checklist: planning, data, URLs and 301 redirects, SEO protection, launch day and the first 30 days.",
    date: "2026-12-22",
    author: "Anvilry Labs",
    serviceSlug: "shopify-migration",
    relatedServices: ["shopify-development", "findability"],
    summary:
      "Most migration problems are planning problems. If you know exactly what is moving, where every old URL will point and how you will check it, launch day is boring, which is the goal. This checklist is the order we work in.",
    sections: [
      {
        heading: "Before you start: take a baseline",
        body: [
          "You cannot tell whether a migration went well unless you know where you started. Before touching anything, record:",
        ],
        list: [
          "Organic sessions, revenue and conversion rate for the last 12 months, by landing page.",
          "Every indexed URL, from a full site crawl plus the Search Console pages report.",
          "Top 100 landing pages by organic traffic and revenue. These get the most attention.",
          "Current rankings for your most valuable search terms.",
          "Core Web Vitals for the homepage, a collection page and a product page.",
        ],
      },
      {
        heading: "Planning: what is moving",
        body: [
          "Write down every type of data and every feature on the current store, then decide for each one: migrate, rebuild or retire.",
        ],
        list: [
          "Products: titles, descriptions, SKUs, prices, variants, images, stock, weights and custom fields.",
          "Collections and categories, including how products are assigned to them.",
          "Customers: names, emails, addresses, marketing consent and tags.",
          "Orders: history for customer accounts, reporting and returns.",
          "Content: pages, blog posts, images and their metadata.",
          "Discounts, gift cards and loyalty balances.",
          "Integrations: email, ERP, fulfilment, accounting and reviews.",
        ],
        after: [
          "WooCommerce variations and Shopify variants do not map one to one. Shopify allows a limited number of options per product, so products with many attributes may need restructuring. Find these early.",
        ],
      },
      {
        heading: "Data migration tools and where they fall short",
        body: [
          "Import apps such as Matrixify, or Shopify's own Store Importer, handle the bulk of products, customers and orders well. Where they struggle:",
        ],
        list: [
          "Custom fields from WooCommerce plugins, which need mapping to Shopify metafields.",
          "Complex variations and product add-ons.",
          "Customer passwords, which cannot be migrated between platforms. Customers will need to reactivate their accounts.",
          "Subscriptions, which usually need a dedicated migration through the new subscription app.",
          "Reviews, which depend on the review app on each side.",
        ],
        after: [
          "Always run test imports into a development store first, and check a sample of products by hand against the old store. Spreadsheets lie; product pages do not.",
        ],
      },
      {
        heading: "SEO protection: the 301 map",
        body: [
          "This is the step that decides whether you keep your rankings. Shopify uses fixed URL patterns such as /products/ and /collections/, so almost every WooCommerce URL will change.",
        ],
        list: [
          "Map every indexed old URL to its closest new equivalent, not to the homepage.",
          "Products to products, categories to collections, posts to blog articles, pages to pages.",
          "Import the redirects into Shopify's URL redirects before launch.",
          "Carry over page titles, meta descriptions and headings for your top landing pages.",
          "Keep image alt text and product descriptions; do not rewrite everything at the same time as moving platforms.",
          "Check that canonical tags and structured data are correct on the new theme.",
        ],
        after: [
          "Redirect chains, where an old URL redirects to another old URL and then to the new one, waste crawl budget and lose value. Flatten them so each old URL goes straight to its final destination.",
        ],
      },
      {
        heading: "Launch day",
        body: ["Pick a quiet trading day, never the start of a sale. Then:"],
        list: [
          "Freeze changes on the old store and run a final delta import of new orders and customers.",
          "Point the domain to Shopify and confirm SSL is active.",
          "Test the redirect map with a crawler against the full list of old URLs.",
          "Place real test orders with each payment method and shipping zone.",
          "Check tracking: GA4 purchase events, ad pixels and email capture.",
          "Submit the new sitemap in Search Console and Bing Webmaster Tools.",
          "Send the account reactivation email to customers, if you have planned one.",
        ],
        ordered: true,
      },
      {
        heading: "The first 30 days",
        body: [
          "A small dip in organic traffic for a few weeks is normal while search engines process the redirects. A large or growing drop is a sign something is wrong. Each week:",
        ],
        list: [
          "Check Search Console for 404 errors and add redirects for anything missed.",
          "Compare organic traffic and revenue for your top landing pages against the baseline.",
          "Watch the pages report for indexing problems on the new URLs.",
          "Check Core Web Vitals; a new theme with many apps can be slower than the old store.",
          "Keep the old store's data export somewhere safe for at least a year.",
        ],
      },
      {
        heading: "The pitfalls we see most often",
        body: [],
        list: [
          "Redirecting everything to the homepage. Search engines treat this as a soft 404 and rankings disappear.",
          "Redesigning, rewriting and migrating at the same time, so nobody can tell what caused a drop.",
          "Forgetting blog posts and content pages that quietly brought in a lot of traffic.",
          "Installing a dozen apps on launch day and wondering why the new store is slower.",
          "Launching the week before a big promotion.",
        ],
      },
      {
        heading: "Planning a migration?",
        body: [
          "We run migrations to this checklist, with a written plan, a tested redirect map and 30 days of monitoring after launch. If you are considering a move, start with a migration enquiry or the free audit: we will review your current store and tell you what the move would involve.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will I lose my Google rankings when I move to Shopify?",
        a: "A short, small dip is common. Complete 301 redirects, preserved metadata and a fast theme keep it small. Missing redirects cause lasting losses.",
      },
      {
        q: "Can customer passwords be migrated?",
        a: "No. Passwords are encrypted differently on each platform. Customers keep their accounts and order history but need to set a new password.",
      },
      {
        q: "How long does a WooCommerce to Shopify migration take?",
        a: "Small stores can move in a few weeks. Larger catalogues with integrations and custom features take longer. A written plan with a fixed launch date keeps it on track.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-web-development-agency",
    title: "How to choose a web development agency (and what to ask)",
    metaTitle: "How to choose a web development agency · Anvilry Labs",
    metaDescription:
      "How to choose a web development agency: red flags, ten questions to ask, what a good proposal contains, and how we answer each question ourselves.",
    date: "2026-12-29",
    author: "Anvilry Labs",
    serviceSlug: "web-development",
    relatedServices: ["custom-software", "ecommerce"],
    summary:
      "Most bad agency experiences were predictable from the first proposal. Vague scope, unclear ownership and no named person are warning signs you can spot before signing. Here are the red flags, ten questions to ask, and our own answers.",
    sections: [
      {
        heading: "Start with the red flags",
        body: [
          "You will learn more from what an agency avoids saying than from its portfolio. Be cautious if you see:",
        ],
        list: [
          "Vague scope. A proposal that says 'website design and development' with a price and no list of pages, features or integrations. Vague scope becomes disputes later.",
          "Locked-in code. Hosting only they can access, a proprietary CMS, or a contract that leaves ownership unclear. You should own what you pay for.",
          "No named contact. 'The team' will look after you. In practice, that often means nobody in particular.",
          "Promises nobody can keep. Guaranteed first-page rankings, fixed launch dates before they have seen your content, unlimited revisions.",
          "No questions. An agency that quotes without asking about your goals, users and constraints is pricing a template, not your project.",
        ],
      },
      {
        heading: "Ten questions to ask any agency",
        body: [
          "Ask these on the first call. Good agencies answer them easily, and in writing.",
        ],
        list: [
          "What exactly is included in the price, page by page and feature by feature?",
          "Who owns the code, design files, content and accounts when the project ends?",
          "Who is my day-to-day contact, and how quickly do they reply?",
          "How do you handle changes once the build has started?",
          "When will I see working progress, not just designs?",
          "How do you test before launch: speed, accessibility, devices, forms?",
          "What happens to my search rankings if you are replacing an existing site?",
          "What does handover include, and could another developer take over easily?",
          "What support is included after launch, and what does ongoing help cost?",
          "Can I speak to a past client about a project like mine?",
        ],
        ordered: true,
      },
      {
        heading: "What a good proposal contains",
        body: [
          "A proposal is the first piece of work an agency does for you. It shows how they think. A good one includes:",
        ],
        list: [
          "Your goals, restated in their words, so you know they listened.",
          "A scope list: pages, templates, features and integrations, plus what is explicitly out of scope.",
          "A timeline with milestones, and what they need from you at each one.",
          "Risks and assumptions, such as content readiness or third-party APIs.",
          "A fixed price for that scope, or a clear explanation of how time is billed.",
          "How changes are requested, quoted and approved.",
          "Ownership, handover and support terms.",
        ],
        after: [
          "If two proposals differ wildly in price, compare their scope lists line by line. The difference is usually there.",
        ],
      },
      {
        heading: "Look at how they work, not only what they made",
        body: [
          "Portfolios show finished work, often heavily polished. They do not show whether the project ran on time, whether the client could edit the site afterwards, or whether it was still fast a year later.",
          "Ask to see a project in progress, a sample proposal or a handover document. Ask past clients what went wrong and how it was handled. Every project has problems; what matters is how the agency deals with them.",
          "Check speed too. Run a couple of their recent client sites through PageSpeed Insights on mobile. If their own work is slow, yours probably will be too.",
        ],
      },
      {
        heading: "How Anvilry Labs answers the ten questions",
        body: [
          "It would be unfair to give you this list without answering it ourselves.",
        ],
        list: [
          "Scope: written in a Blueprint, page by page, with what is out of scope listed too.",
          "Ownership: you own the code, designs, content and accounts at handover. No lock-in.",
          "Contact: one named person for the whole project. We reply within one working day.",
          "Changes: quoted before they are built. Nothing is added to the invoice without your agreement.",
          "Progress: a working demo at every milestone, on a preview link you can click.",
          "Testing: speed, accessibility, cross-device, forms and tracking checks in our Proof stage.",
          "Rankings: a redirect map and SEO checks whenever we replace an existing site.",
          "Handover: documentation, credentials and a walkthrough. Another developer could pick it up.",
          "Support: a defined post-launch window, then optional care quoted separately.",
          "References: we will connect you with a past client where they have agreed to it.",
        ],
        ordered: true,
      },
      {
        heading: "A simple way to decide",
        body: [
          "Shortlist two or three agencies. Send each the same short brief: goals, must-have pages and features, integrations, budget range and deadline. Compare how they respond, not only what they charge: the questions they ask, how clear the proposal is, and how they answer the ten questions above.",
          "If you would like to see how we would approach your project, book a free consultation. If you have an existing site, the free audit is a low-effort way to see how we think before committing to anything.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I choose a freelancer or an agency?",
        a: "Freelancers can be excellent for smaller, well-defined jobs. Agencies suit projects that need several skills, a defined process and continuity if someone is unavailable. Ask the same ten questions either way.",
      },
      {
        q: "Is a fixed price or hourly billing better?",
        a: "Fixed price suits work with clear scope. Hourly or retainer suits ongoing or exploratory work. Our fixed price or retainer article covers the trade-offs.",
      },
      {
        q: "How many agencies should I talk to?",
        a: "Two or three is usually enough to compare approaches without spending weeks on calls.",
      },
    ],
  },
];
