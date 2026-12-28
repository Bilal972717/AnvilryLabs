import Link from "next/link";
import { AnvilryLogo } from "@/components/AnvilryLogo";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { TrustpilotWidget } from "@/components/TrustpilotWidget";
import { siteConfig } from "@/lib/site";

const linkClass =
  "text-sm text-bone/75 transition hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-copper";

const profiles = [
  { href: siteConfig.social.linkedin, label: "LinkedIn" },
  { href: siteConfig.social.clutch, label: "Clutch" },
  { href: siteConfig.social.trustpilot, label: "Trustpilot" },
  { href: siteConfig.social.google, label: "Google reviews" },
];

const explore = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/journal", label: "Journal" },
  { href: "/pricing-guide", label: "Pricing guide" },
  { href: "/free-audit", label: "Free audit" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-forge-navy text-bone">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center">
            <AnvilryLogo variant="dark" className="h-14 sm:h-16" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/70">
            Software, properly forged. Websites, apps and custom software built
            to hold up — then made easy to find.
          </p>
          <div className="mt-6 max-w-xs">
            <TrustpilotWidget theme="dark" />
          </div>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-copper">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5">
            {explore.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-bone/75 transition hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge-copper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-copper">
            Connect
          </p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </a>
            </li>
            {profiles.map((p) => (
              <li key={p.label}>
                <a href={p.href} target="_blank" rel="noopener noreferrer me" className={linkClass}>
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 pr-36 text-xs text-bone/55 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pr-40">
          <p>© 2026 Anvilry Labs · anvilrylabs.com</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <Link href="/privacy" className="transition hover:text-bone">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:text-bone">
                Terms
              </Link>
            </li>
            <li>
              <CookieSettingsButton className="cursor-pointer transition hover:text-bone" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
