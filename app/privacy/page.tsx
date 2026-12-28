import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Anvilry Labs collects, uses and protects personal data from website visitors, enquiries and audit requests, and the cookies the site uses.",
  path: "/privacy",
});

const link =
  "font-semibold text-brass underline decoration-heat/60 underline-offset-4 hover:text-ink";

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      <p key="a">
        {siteConfig.name} (“we”, “us”) builds websites, apps and custom
        software. We are the controller of the personal data described here.
        For any privacy question or request, email{" "}
        <a className={link} href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
        .
      </p>,
    ],
  },
  {
    heading: "What we collect",
    body: [
      <p key="a">
        <strong>When you contact us or request an audit:</strong> your name,
        work email, website address, what matters most to you, and anything
        you write in the message field. We also record the page you sent it
        from and how you found the site (referrer and UTM campaign tags).
      </p>,
      <p key="b">
        <strong>When you book a call:</strong> the booking page is run by
        Calendly, which collects your name, email and chosen time under its own
        privacy policy and passes them to us.
      </p>,
      <p key="d">
        <strong>When you review us:</strong> the Trustpilot widget on this
        site is loaded from Trustpilot, which may set its own cookies. Reviews
        you leave are handled by Trustpilot under its privacy policy.
      </p>,
      <p key="c">
        <strong>When you browse:</strong> if you accept analytics cookies,
        Google Analytics records pages viewed, device type, approximate
        location and actions such as form submissions. If you do not accept,
        no analytics cookies are set.
      </p>,
    ],
  },
  {
    heading: "Why we use it, and our lawful basis",
    body: [
      <p key="a">
        To reply to your enquiry, prepare the audit you asked for, and send a
        proposal if you want one. The lawful basis is taking steps at your
        request before a contract, and our legitimate interest in answering
        business enquiries.
      </p>,
      <p key="b">
        To understand which pages and campaigns bring enquiries, so we can
        improve the site. The lawful basis is your consent, which you can
        withdraw at any time.
      </p>,
      <p key="c">
        We do not sell personal data and we do not add you to a newsletter
        unless you ask us to.
      </p>,
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      <p key="a">
        We use a small number of service providers who process data on our
        behalf: Vercel (website hosting), Google (Google Workspace and Google
        Sheets for our enquiry log, Google Analytics and Tag Manager for site
        analytics), our email provider for sending and receiving email,
        Calendly for call bookings, and Trustpilot for reviews. Some of these providers store data outside
        the UK and EU; where they do, transfers are covered by the UK and EU
        standard contractual clauses or an adequacy decision.
      </p>,
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      <p key="a">
        Enquiries that do not become projects are deleted within 24 months of
        our last contact. Client records are kept for as long as the law
        requires for tax and accounting. Analytics data is kept for 14 months.
      </p>,
    ],
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: [
      <p key="a">
        The site only sets analytics cookies (Google Analytics, names starting
        with <code>_ga</code>) if you accept them in the cookie notice. We store
        your choice in your browser’s local storage so we do not ask again.
        Without consent, Google receives anonymous, cookieless signals only.
      </p>,
      <p key="b">
        You can change your choice at any time:{" "}
        <CookieSettingsButton className={`${link} cursor-pointer`} />.
      </p>,
    ],
  },
  {
    heading: "Your rights",
    body: [
      <p key="a">
        You can ask to see the data we hold about you, correct it, delete it,
        restrict or object to how we use it, or receive a copy to take
        elsewhere. Email{" "}
        <a className={link} href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>{" "}
        and we will reply within one month.
      </p>,
      <p key="b">
        If you are unhappy with how we handle your data you can complain to the
        UK Information Commissioner’s Office (ico.org.uk) or your local data
        protection authority.
      </p>,
    ],
  },
  {
    heading: "Changes",
    body: [
      <p key="a">
        We will update this page if how we use data changes, and change the
        date at the top. See also our{" "}
        <Link className={link} href="/terms">
          terms of use
        </Link>
        .
      </p>,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb="Privacy policy"
      title="Privacy policy"
      lead="What we collect when you visit, enquire or request an audit, why, and how to control it."
      updated="29 December 2026"
      sections={sections}
    />
  );
}
