import type { FaqItem } from "@/lib/faqs";

/**
 * UAE landing pages from the re-audit keyword map. Each targets one Dubai
 * search cluster and shares the DubaiLandingPage layout. Claims stay
 * honest: no local office or UAE reviews are implied.
 */
export type DubaiPage = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  title: string;
  highlight?: string;
  lead: string;
  /** Prefix for CTA tracking locations. */
  location: string;
  services: {
    eyebrow: string;
    title: string;
    aside: string;
    items: { href: string; title: string; body: string }[];
  };
  local: { eyebrow: string; title: string; body: string; items: string[] };
  choose: { title: string; body: string; items: { title: string; body: string }[] };
  steps: { title: string; body: string }[];
  faqs: FaqItem[];
  auditTitle: string;
  schema: { name: string; serviceType: string; description: string };
};

const remoteFaq = (what: string): FaqItem => ({
  q: `Are you a ${what} based in Dubai?`,
  a: `We work with UAE businesses remotely, with a named contact who replies within one working day and calls booked at times that suit you. You get the same written scope, demos and handover as from any local ${what} in Dubai.`,
});

export const webDevelopmentDubai: DubaiPage = {
  path: "/web-development-dubai",
  metaTitle: "Web Development Company in Dubai",
  metaDescription:
    "Web development company in Dubai for UAE brands: websites, ecommerce website development, Shopify and SEO in Arabic and English. Fixed scope, named contact, you own the code.",
  crumb: "Web development in Dubai",
  title: "Web development company in Dubai for brands that want to be found.",
  highlight: "to be found.",
  lead: "Anvilry Labs is a web development company for Dubai and UAE brands: bilingual websites, ecommerce website development on Shopify, custom software and SEO, delivered with a fixed scope and a named contact. You own the code.",
  location: "dubai",
  services: {
    eyebrow: "Web development agency in Dubai",
    title: "What we build for UAE brands.",
    aside: "One team for the site, the store and the search traffic.",
    items: [
      {
        href: "/services/web-development",
        title: "Website development",
        body: "Fast, bilingual websites built from scratch, with SEO and analytics from day one.",
      },
      {
        href: "/services/shopify-development#dubai",
        title: "Ecommerce website development",
        body: "Shopify and Shopify Plus stores for the Gulf: Arabic and English, AED pricing, Tabby, Tamara and cash on delivery.",
      },
      {
        href: "/mobile-app-development-dubai",
        title: "Mobile app development",
        body: "Arabic and English iOS and Android apps for UAE businesses.",
      },
      {
        href: "/seo-company-dubai",
        title: "SEO for UAE search",
        body: "Technical SEO and content for Arabic and English searches across the UAE and GCC.",
      },
    ],
  },
  local: {
    eyebrow: "Built for the UAE",
    title: "Ecommerce and websites that work in the Gulf.",
    body: "The details that decide whether UAE visitors trust the site and complete a purchase or enquiry.",
    items: [
      "Arabic and English sites with proper right-to-left layouts, not translated text on an English template",
      "Ecommerce website design in Dubai that supports AED and GCC currencies, VAT-ready pricing and local delivery",
      "Payment options Gulf customers expect: cards, Apple Pay, Tabby, Tamara and cash on delivery",
      "Arabic and English metadata, hreflang and Google Business Profile set up for local search",
      "Hosting and performance tuned for visitors on UAE mobile networks",
    ],
  },
  choose: {
    title: "How to choose the best web development company in Dubai.",
    body: "Five questions that separate a reliable partner from an expensive lesson, whoever you hire.",
    items: [
      {
        title: "Ask for a written scope and a fixed price",
        body: "The best web development company in Dubai for you is one that tells you exactly what you get before you pay. Hourly estimates that grow are the most common complaint in the market.",
      },
      {
        title: "Check they build Arabic properly",
        body: "Ask to see a right-to-left layout on a phone. Mirrored navigation, Arabic typography and translated metadata separate real bilingual work from a plugin.",
      },
      {
        title: "Make sure you own the code and accounts",
        body: "Your domain, hosting, store and code should be in your name. Some agencies keep them, which makes leaving expensive.",
      },
      {
        title: "Look at speed and SEO, not only design",
        body: "A good-looking site that loads slowly on mobile or cannot be found on Google will not bring enquiries. Ask how they measure both.",
      },
      {
        title: "Meet the people who will do the work",
        body: "Ask who your named contact is and who writes the code. A web development agency in Dubai that subcontracts everything cannot answer quickly when something breaks.",
      },
    ],
  },
  steps: [
    { title: "Brief", body: "Goals, markets, languages and must-have integrations, agreed in writing." },
    { title: "Blueprint", body: "Sitemap, page plan, timeline and a fixed quote before production." },
    { title: "Forge", body: "Design and build with a working demo you can click each milestone." },
    { title: "Proof", body: "Arabic and English QA on real devices, speed and SEO checks." },
    { title: "Handover", body: "Launch, training and documentation. You own everything." },
  ],
  faqs: [
    remoteFaq("web development company"),
    {
      q: "How much does website development cost in Dubai?",
      a: "It depends on the number of pages, languages, integrations and whether you need ecommerce. We give a fixed quote after a short brief, so you know the full price before any work starts. Our pricing guide explains what moves the number.",
    },
    {
      q: "Do you build Arabic and English websites?",
      a: "Yes. We build bilingual sites with proper right-to-left layouts, Arabic typography, translated metadata and hreflang so both versions can rank.",
    },
    {
      q: "Can you build an ecommerce store for the UAE?",
      a: "Yes. Ecommerce website development in Dubai is usually Shopify for us: AED pricing, VAT, Tabby and Tamara, cash on delivery and shipping across the GCC. We also build on WooCommerce when it fits better.",
    },
    {
      q: "Are you a Shopify agency in Dubai?",
      a: "We build and improve Shopify and Shopify Plus stores for brands in Dubai and the wider GCC, including Arabic storefronts and Shopify Markets for selling to Saudi Arabia and other Gulf countries.",
    },
    {
      q: "Do you offer SEO for Dubai businesses?",
      a: "Yes. SEO is part of every build, and we offer technical SEO audits and ongoing work for Arabic and English search. Start with a free written audit of your current site.",
    },
    {
      q: "How long does a website take?",
      a: "A focused marketing site usually takes a few weeks; ecommerce and custom software take longer. We agree a launch date in Blueprint and show progress every week.",
    },
  ],
  auditTitle: "See what is holding your site back.",
  schema: {
    name: "Web development in Dubai",
    serviceType: "Web development",
    description:
      "Websites, ecommerce website development, Shopify and SEO for brands in Dubai and the UAE.",
  },
};

export const mobileAppDevelopmentDubai: DubaiPage = {
  path: "/mobile-app-development-dubai",
  metaTitle: "Mobile App Development Company in Dubai",
  metaDescription:
    "Mobile app development company in Dubai: Arabic and English iOS and Android apps for UAE businesses, with backends, payments and a fixed scope. You own the code and store accounts.",
  crumb: "Mobile app development in Dubai",
  title: "Mobile app development company in Dubai for apps people keep using.",
  highlight: "keep using.",
  lead: "Anvilry Labs is a mobile application development company for Dubai and UAE businesses: Arabic and English iOS and Android apps, the backend and admin tools behind them, and a clean handover. Fixed scope, installable builds at every milestone, and your name on the code and store accounts.",
  location: "dubai_app",
  services: {
    eyebrow: "Mobile application development in Dubai",
    title: "What we build for UAE businesses.",
    aside: "One team for the app, the backend and the website it connects to.",
    items: [
      {
        href: "/services/app-development",
        title: "iOS and Android apps",
        body: "Cross-platform or native apps, chosen for your product and budget, published to the App Store and Google Play.",
      },
      {
        href: "/services/custom-software",
        title: "Backends, portals and admin tools",
        body: "APIs, logins, dashboards and integrations so your team can run the app day to day.",
      },
      {
        href: "/services/shopify-development#dubai",
        title: "Commerce apps",
        body: "Shopping apps and loyalty features connected to your Shopify store, with Gulf payment options.",
      },
      {
        href: "/web-development-dubai",
        title: "Websites to match",
        body: "A fast bilingual website that sends visitors to the app and ranks in UAE search.",
      },
    ],
  },
  local: {
    eyebrow: "Built for the UAE",
    title: "Apps that feel right to Gulf users.",
    body: "The details that decide whether UAE users trust an app, sign up and come back.",
    items: [
      "Arabic and English interfaces with proper right-to-left layouts, mirrored navigation and Arabic typography",
      "Apple Pay, cards and Gulf options such as Tabby and Tamara where they suit your business",
      "UAE Pass sign-in and local SMS providers scoped where your use case needs them",
      "Push notifications and store listings written in both languages",
      "Performance and offline behaviour tested on the phones your customers use",
    ],
  },
  choose: {
    title: "How to choose a mobile app development company in Dubai.",
    body: "Five questions worth asking any app developer before you sign.",
    items: [
      {
        title: "Get a written scope and a fixed price",
        body: "App quotes that start low and double during the build are common. Ask for the screens, features and price in writing before production.",
      },
      {
        title: "Ask to install a build early",
        body: "A good mobile app development company gives you test builds on your own phone at each milestone, not just screenshots.",
      },
      {
        title: "Own the code and the store accounts",
        body: "Your app should be published under your Apple and Google developer accounts, with code in your repository. Otherwise changing developer later means starting again.",
      },
      {
        title: "Check the Arabic version, not only the English",
        body: "Ask to see a right-to-left screen. Flipped layouts, Arabic fonts and translated store listings show real bilingual experience.",
      },
      {
        title: "Plan for after launch",
        body: "iOS and Android update every year. Ask how updates, crashes and new features will be handled once the app is live.",
      },
    ],
  },
  steps: [
    { title: "Brief", body: "Users, goals, platforms and must-have features, agreed in writing." },
    { title: "Blueprint", body: "Screens, user flows, backend plan, timeline and a fixed quote." },
    { title: "Forge", body: "Build in milestones with test builds you install on your own phone." },
    { title: "Proof", body: "Arabic and English QA on real devices, then App Store and Google Play submission." },
    { title: "Handover", body: "Code, store accounts and documentation, with optional ongoing support." },
  ],
  faqs: [
    remoteFaq("mobile app development company"),
    {
      q: "How much does it cost to build an app in Dubai?",
      a: "It depends on screens, user roles, backend needs, integrations and whether you need iOS, Android or both. We give a fixed price after a short Blueprint, so the full cost is agreed before production.",
    },
    {
      q: "Do you build Arabic and English apps?",
      a: "Yes. We build bilingual apps with right-to-left layouts, Arabic typography and translated store listings, not just swapped text.",
    },
    {
      q: "iOS, Android or both?",
      a: "Most UAE businesses need both. A cross-platform framework usually builds both from one codebase for less; native makes sense for demanding device features. We recommend in writing.",
    },
    {
      q: "Do you publish the app to the App Store and Google Play?",
      a: "Yes. We prepare the listings and handle submission under your developer accounts. Apple and Google review decisions are theirs, but we build to their guidelines from the start.",
    },
    {
      q: "Can you build the backend and admin panel?",
      a: "Yes. Most projects include APIs, logins, an admin dashboard and integrations with your website, CRM or store.",
    },
    {
      q: "How long does an app take?",
      a: "A focused first release usually takes a few months. We agree a launch date in Blueprint and you install a working build at each milestone.",
    },
  ],
  auditTitle: "Already have an app or site? Get a free review.",
  schema: {
    name: "Mobile app development in Dubai",
    serviceType: "Mobile app development",
    description:
      "Arabic and English iOS and Android apps, backends and admin tools for businesses in Dubai and the UAE.",
  },
};

export const seoCompanyDubai: DubaiPage = {
  path: "/seo-company-dubai",
  metaTitle: "SEO Company in Dubai: Technical SEO & Arabic SEO",
  metaDescription:
    "SEO company in Dubai for UAE businesses and online stores: technical SEO audits, Arabic and English SEO, local search and ecommerce SEO. Plain reports, no ranking guarantees.",
  crumb: "SEO in Dubai",
  title: "SEO company in Dubai for businesses that want enquiries, not reports.",
  highlight: "not reports.",
  lead: "Anvilry Labs is an SEO company for Dubai and UAE businesses: technical SEO, Arabic and English content and local search, done by the same engineers who build websites and stores. We fix what holds your site back first, then report in plain language on what moved.",
  location: "dubai_seo",
  services: {
    eyebrow: "SEO services in Dubai",
    title: "What we do for UAE search.",
    aside: "SEO done by people who can also change the code.",
    items: [
      {
        href: "/free-audit",
        title: "Technical SEO audit",
        body: "Indexing, speed, structure and structured data, with fixes ranked by impact. Start with the free version.",
      },
      {
        href: "/services/ecommerce-seo",
        title: "Ecommerce SEO",
        body: "Shopify and WooCommerce collection and product pages that rank for what Gulf shoppers search.",
      },
      {
        href: "/services/findability",
        title: "Ongoing SEO",
        body: "Monthly technical fixes, content and reporting tied to enquiries and sales.",
      },
      {
        href: "/web-development-dubai",
        title: "SEO-ready rebuilds",
        body: "When the site itself is the problem, a rebuild with SEO, speed and redirects planned from day one.",
      },
    ],
  },
  local: {
    eyebrow: "Built for UAE search",
    title: "SEO that works in Arabic and English.",
    body: "The details that decide whether UAE searchers find you, in either language.",
    items: [
      "Arabic and English pages with correct hreflang, so each version ranks for its own searches",
      "Arabic keyword research based on how people actually search, not literal translations",
      "Google Business Profile and local signals for searches in Dubai, Abu Dhabi and across the UAE",
      "Technical fixes for speed on UAE mobile networks and Core Web Vitals",
      "Structured data for services, products, reviews and FAQs",
    ],
  },
  choose: {
    title: "How to choose the top SEO company in Dubai for you.",
    body: "Five questions that separate real SEO work from monthly reports.",
    items: [
      {
        title: "Be wary of ranking guarantees",
        body: "No one controls Google. A top SEO company in Dubai will promise work and transparency, not a position on page one.",
      },
      {
        title: "Ask who implements the fixes",
        body: "Many agencies send recommendations your developer never has time for. Ask whether they change the site themselves.",
      },
      {
        title: "Check their Arabic SEO approach",
        body: "Translated English keywords miss how people search in Arabic. Ask how they research and structure Arabic pages.",
      },
      {
        title: "Insist on reporting tied to enquiries",
        body: "Rankings and traffic are means, not ends. Ask how they will show which searches bring enquiries or sales.",
      },
      {
        title: "Start with an audit, not a long contract",
        body: "A written audit shows how an agency thinks before you commit to a retainer.",
      },
    ],
  },
  steps: [
    { title: "Baseline", body: "Search Console, analytics and a full crawl of the site." },
    { title: "Audit", body: "Technical issues ranked by impact, with the fix for each." },
    { title: "Keyword map", body: "Arabic and English searches mapped to the pages that should rank." },
    { title: "Fix", body: "We implement technical, structural and content changes ourselves." },
    { title: "Report", body: "Monthly numbers in plain language, tied to enquiries and sales." },
  ],
  faqs: [
    remoteFaq("SEO company"),
    {
      q: "How much does SEO cost in Dubai?",
      a: "We price SEO as a fixed audit and fix project or a monthly retainer with agreed deliverables, based on the size of the site and the competition for your searches. Start with the free audit and we will recommend which fits.",
    },
    {
      q: "Do you do Arabic SEO?",
      a: "Yes. We research Arabic searches separately, build Arabic pages with proper right-to-left layouts and translated metadata, and set up hreflang so Arabic and English versions each rank.",
    },
    {
      q: "Can you guarantee first-page rankings?",
      a: "No, and you should be careful of anyone who does. We guarantee the work, the reporting and our honesty about what is moving and what is not.",
    },
    {
      q: "How long does SEO take to work?",
      a: "Technical fixes often show in Search Console within weeks. Ranking gains for competitive Dubai searches usually take three to six months.",
    },
    {
      q: "Do you do local SEO for Dubai businesses?",
      a: "Yes: Google Business Profile, local landing pages, structured data and reviews for searches in Dubai and other emirates.",
    },
    {
      q: "Do you do SEO for online stores?",
      a: "Yes. Ecommerce SEO for Shopify and WooCommerce is a large part of our work, including product schema, collection pages and migration SEO.",
    },
  ],
  auditTitle: "Get a free SEO audit of your site.",
  schema: {
    name: "SEO services in Dubai",
    serviceType: "Search engine optimization",
    description:
      "Technical SEO, Arabic and English SEO, local SEO and ecommerce SEO for businesses in Dubai and the UAE.",
  },
};
