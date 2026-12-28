"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";
import { CONSENT_KEY, captureAttribution, trackEvent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-TC4CR073C0";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-KRQ2SS42";

/**
 * Site-wide analytics: GA4 (gtag.js), Google Tag Manager, UTM capture and
 * mailto click tracking. If the GTM container also fires a GA4 config tag,
 * set NEXT_PUBLIC_GA_ID="" to avoid double counting page views.
 *
 * Google Consent Mode v2: analytics and ad storage start "denied" (no
 * cookies, cookieless pings only) until the visitor accepts in the cookie
 * notice. A stored choice is applied before any tag loads.
 */
const consentDefaults = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var c=null;try{c=localStorage.getItem('${CONSENT_KEY}');}catch(e){}var s=c==='granted'?'granted':'denied';gtag('consent','default',{analytics_storage:s,ad_storage:s,ad_user_data:s,ad_personalization:s,wait_for_update:500});gtag('set','ads_data_redaction',true);`;
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.('a[href^="mailto:"]');
      if (!link) return;
      trackEvent("click_email", {
        location: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  const gtmLoader = GTM_ID
    ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`
    : "";
  const gaConfig = GA_ID ? `gtag('js',new Date());gtag('config','${GA_ID}');` : "";

  return (
    <>
      {/* One inline script so consent defaults always run before GA4 and GTM. */}
      <Script id="analytics-init" strategy="afterInteractive">
        {consentDefaults + gaConfig + gtmLoader}
      </Script>
      {GA_ID ? (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}

/** Fires a single event when mounted (e.g. pricing_guide_view). */
export function TrackView({
  event,
  props,
}: {
  event: string;
  props?: Record<string, string>;
}) {
  useEffect(() => {
    trackEvent(event, props);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);
  return null;
}
