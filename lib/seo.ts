import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

const ogImage = {
  url: "/og-banner.jpg",
  width: 1200,
  height: 630,
  alt: siteConfig.name,
};

/**
 * Per-page metadata with its own canonical, og:title, og:description and
 * og:url. Next merges metadata shallowly, so a page that sets only title and
 * description would otherwise inherit the homepage's Open Graph values.
 *
 * `title` is the short page title (the layout template adds " · Anvilry Labs").
 * Pass `absoluteTitle` to skip the template, e.g. on the homepage.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: "en_GB",
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
