import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of use",
  description:
    "Terms for using the Anvilry Labs website and its free audit, and how project work is contracted.",
  path: "/terms",
});

const link =
  "font-semibold text-brass underline decoration-heat/60 underline-offset-4 hover:text-ink";

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: [
      <p key="a">
        These terms cover your use of anvilrylabs.com and the free audit we
        offer on it. By using the site you accept them. If you do not agree,
        please do not use the site.
      </p>,
    ],
  },
  {
    heading: "Project work",
    body: [
      <p key="a">
        Nothing on this site is an offer to supply services. Every project is
        agreed in a written proposal and contract that sets out scope, price,
        timeline, payment terms and ownership. If that contract conflicts with
        these terms, the contract wins.
      </p>,
    ],
  },
  {
    heading: "The free audit",
    body: [
      <p key="a">
        The free audit is a written review of publicly visible parts of your
        website, such as speed, technical SEO and structure. We only review
        sites you own or are authorised to represent, and we do not log in to,
        change or stress-test your systems. The audit is our professional
        opinion at the time of review; it is not a guarantee of rankings,
        traffic or sales. There is no obligation to hire us afterwards.
      </p>,
    ],
  },
  {
    heading: "Content on this site",
    body: [
      <p key="a">
        Articles, guides and price ranges are general information to help you
        plan. They are not advice for your specific situation, and figures can
        change. We work to keep them accurate but cannot promise they are
        complete or current.
      </p>,
      <p key="b">
        The text, design, logo and code of this site belong to{" "}
        {siteConfig.name}. You may share links and short quotes with credit;
        please ask before copying anything else.
      </p>,
    ],
  },
  {
    heading: "Links to other sites",
    body: [
      <p key="a">
        We link to other websites, such as booking and review platforms. We are
        not responsible for their content or how they handle your data.
      </p>,
    ],
  },
  {
    heading: "Liability",
    body: [
      <p key="a">
        We provide the site “as is”. To the extent the law allows, we are not
        liable for any loss arising from using the site or relying on its
        content. Nothing in these terms limits liability that cannot be limited
        by law.
      </p>,
    ],
  },
  {
    heading: "Law and contact",
    body: [
      <p key="a">
        These terms are governed by the laws of England and Wales. Questions:{" "}
        <a className={link} href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
        . How we handle personal data is set out in our{" "}
        <Link className={link} href="/privacy">
          privacy policy
        </Link>
        .
      </p>,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms of use"
      title="Terms of use"
      lead="The ground rules for using this site and the free audit."
      updated="29 December 2026"
      sections={sections}
    />
  );
}
