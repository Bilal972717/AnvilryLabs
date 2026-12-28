"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/site";

declare global {
  interface Window {
    Trustpilot?: { loadFromElement: (el: HTMLElement, forceReload?: boolean) => void };
  }
}

const BUSINESS_UNIT_ID = "6aff544830d26ccd32cb6178";
/** Review Collector template ("Review us on Trustpilot"). */
const REVIEW_COLLECTOR = "56278e9abfbbba0bdcd568bc";

/**
 * Trustpilot TrustBox. Loads the bootstrap script once, then renders this
 * element explicitly, because the script only scans the page on first load
 * and would miss widgets that appear after client-side navigation.
 */
export function TrustpilotWidget({
  theme = "light",
  className,
}: {
  theme?: "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && window.Trustpilot) {
      window.Trustpilot.loadFromElement(ref.current, true);
    }
  }, []);

  return (
    <>
      <Script
        id="trustpilot-bootstrap"
        src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
        strategy="lazyOnload"
        onReady={() => {
          if (ref.current && window.Trustpilot) {
            window.Trustpilot.loadFromElement(ref.current, true);
          }
        }}
      />
      <div
        ref={ref}
        className={`trustpilot-widget ${className ?? ""}`}
        data-locale="en-US"
        data-template-id={REVIEW_COLLECTOR}
        data-businessunit-id={BUSINESS_UNIT_ID}
        data-style-height="52px"
        data-style-width="100%"
        data-theme={theme}
      >
        <a href={siteConfig.social.trustpilot} target="_blank" rel="noopener noreferrer">
          Trustpilot
        </a>
      </div>
    </>
  );
}
