import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { AuditProvider } from "@/components/AuditProvider";
import { FixedAuditButton } from "@/components/FixedAuditButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CookieConsent } from "@/components/CookieConsent";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig, sameAs } from "@/lib/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Anvilry Labs | Custom Software, Web & Shopify Development",
    template: "%s · Anvilry Labs",
  },
  description: "Custom software development company for web, app, Shopify and WooCommerce builds, then made easy to find with SEO. Fixed scope, named contact, full ownership.",
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/mark-light.png", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Anvilry Labs | Custom Software, Web & Shopify Development",
    description: "Custom software development company for web, app, Shopify and WooCommerce builds, then made easy to find with SEO. Fixed scope, named contact, full ownership.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Anvilry Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anvilry Labs | Custom Software, Web & Shopify Development",
    description: "Custom software development company for web, app, Shopify and WooCommerce builds, then made easy to find with SEO. Fixed scope, named contact, full ownership.",
    images: ["/og-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Search Console / Bing Webmaster verification. Set the env vars to the
  // token from each tool's "HTML tag" method (or verify via DNS instead).
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  logo: `${siteConfig.url}/logo-primary-light.png`,
  image: `${siteConfig.url}/og-banner.jpg`,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: siteConfig.email,
    availableLanguage: ["English"],
    areaServed: ["US", "GB", "EU", "AE", "SA"],
  },
  ...(sameAs.length ? { sameAs } : {}),
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const professionalServiceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  description: siteConfig.description,
  areaServed: ["US", "GB", "EU", "AE", "SA"],
  parentOrganization: { "@id": `${siteConfig.url}/#organization` },
  serviceType: [
    "Shopify development",
    "WooCommerce development",
    "Shopify migration",
    "Website speed optimization",
    "Ecommerce SEO",
    "Custom software development",
    "Web development",
    "Mobile app development",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        fraunces.variable,
        inter.variable,
        jetbrainsMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <JsonLd data={professionalServiceLd} />
        <a
          href="#main"
          className="absolute left-4 top-4 z-[100] -translate-y-[200%] rounded-md bg-heat px-4 py-2 text-sm font-semibold text-white transition focus:translate-y-0"
        >
          Skip to content
        </a>
        <AuditProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FixedAuditButton />
        </AuditProvider>
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}
