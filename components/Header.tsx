"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAudit } from "@/components/AuditProvider";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

const links = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { openAudit, openConsultation } = useAudit();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [underline, setUnderline] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const moveUnderline = (el: HTMLElement) => {
    setUnderline({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  };
  const hideUnderline = () =>
    setUnderline((prev) => ({ ...prev, visible: false }));

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty(
        "--site-header-h",
        `${node.getBoundingClientRect().height}px`,
      );
    };

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const sidebar = sidebarRef.current;
    const closeBtn = closeButtonRef.current;

    requestAnimationFrame(() => {
      closeBtn?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (e.key !== "Tab" || !sidebar) return;

      const focusable = [
        ...sidebar.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

      if (focusable.length === 0) return;

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-line/80 bg-paper/75 backdrop-blur-2xl"
      >
        <span
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-heat/70 to-heat"
          style={{ transform: "scaleX(0)" }}
        />
        <button
          type="button"
          onClick={() => {
            trackEvent("audit_cta_click", { location: "announcement_bar" });
            openAudit();
          }}
          className="group flex w-full cursor-pointer items-center justify-center border-b border-line bg-[#0b1220] px-4 py-2.5 text-center text-[#ffffff] transition hover:bg-[#1e293b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-heat"
        >
          <span className="max-w-[22rem] text-[12px] font-medium leading-snug text-[#ffffff]/85 sm:max-w-none sm:text-[13px]">
            Free website and SEO audit for new enquiries.{" "}
            <span className="inline-flex items-center gap-1 font-semibold text-heading transition group-hover:text-[#a4662c]">
              Claim yours
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </span>
        </button>

        <div className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
          <Link
            href="/"
            className="group flex items-center rounded-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/logo-nav.png"
              alt="Anvilry Labs"
              width={537}
              height={434}
              priority
              className="h-14 w-auto sm:h-16"
            />
          </Link>

          <nav
            className="relative hidden h-full items-center lg:flex"
            aria-label="Primary"
            onMouseLeave={hideUnderline}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-heat/45 transition-all duration-300 ease-out motion-reduce:transition-none ${
                underline.visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: underline.left + 14, width: Math.max(underline.width - 28, 0) }}
            />
            {links.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={(e) =>
                    active ? hideUnderline() : moveUnderline(e.currentTarget)
                  }
                  onFocus={(e) =>
                    active ? hideUnderline() : moveUnderline(e.currentTarget)
                  }
                  onBlur={hideUnderline}
                  className={`relative flex h-full items-center px-3.5 text-[15px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-heat xl:px-4 ${
                    active ? "font-semibold text-ink" : "text-steel hover:text-ink"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-0 h-0.5 rounded-full bg-heat xl:inset-x-4"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                trackEvent("audit_cta_click", { location: "header" });
                openAudit();
              }}
              className="btn-heat hidden cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold text-ink sm:inline-flex"
            >
              Free audit
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-line text-ink transition hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-sidebar" : undefined}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              <span className="flex w-4 flex-col gap-1" aria-hidden="true">
                <span
                  className={`h-0.5 w-full bg-ink transition ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`}
                />
                <span
                  className={`h-0.5 w-full bg-ink transition ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`h-0.5 w-full bg-ink transition ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          menuOpen ? "visible" : "invisible transition-[visibility] delay-300"
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          className={`absolute inset-0 bg-overlay backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />

        <aside
          ref={sidebarRef}
          id="mobile-sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className={`absolute inset-y-2 right-2 flex w-[min(88vw,24rem)] flex-col overflow-hidden rounded-3xl border border-line bg-panel shadow-[-20px_0_60px_rgba(11,18,32,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
            menuOpen ? "translate-x-0" : "translate-x-[calc(100%+1rem)]"
          }`}
        >
          <div className="heat-bar absolute inset-x-0 top-0 h-px" />
          <div className="flex items-center justify-between px-5 pb-2 pt-4">
            <Link href="/" onClick={() => setMenuOpen(false)} className="rounded-sm">
              <Image
                src="/logo-nav.png"
                alt="Anvilry Labs"
                width={537}
                height={434}
                className="h-11 w-auto"
              />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition hover:rotate-90 hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat"
              aria-label="Close menu"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <p className="px-6 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-steel">
            Menu
          </p>

          <nav className="flex-1 overflow-y-auto px-3 py-2" aria-label="Mobile">
            <ul>
              {links.map((link, i) => {
                const active =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <li
                    key={link.href}
                    className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                      menuOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                    }`}
                    style={{ transitionDelay: menuOpen ? `${120 + i * 40}ms` : "0ms" }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-4 rounded-2xl px-3 py-3.5 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat ${
                        active ? "bg-heat/10" : "hover:bg-forge"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] ${active ? "text-heat" : "text-steel"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 font-display text-2xl font-bold tracking-tight ${
                          active ? "text-heat-deep" : "text-ink"
                        }`}
                      >
                        {link.label}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className={`h-5 w-5 transition ${
                          active
                            ? "text-heat"
                            : "text-steel/50 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-heat"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div
            className={`space-y-3 border-t border-line bg-forge/60 p-5 transition-all duration-500 ease-out motion-reduce:transition-none ${
              menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: menuOpen ? "420ms" : "0ms" }}
          >
            <button
              type="button"
              onClick={() => {
                trackEvent("audit_cta_click", { location: "mobile_menu" });
                setMenuOpen(false);
                openAudit();
              }}
              className="btn-heat group/cta flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3.5 text-base font-semibold"
            >
              Get my free audit
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5"
              />
            </button>
            <button
              type="button"
              onClick={() => {
                trackEvent("consultation_cta_click", { location: "mobile_menu" });
                setMenuOpen(false);
                openConsultation();
              }}
              className="btn-ghost w-full cursor-pointer rounded-full px-4 py-3.5 text-base font-semibold text-ink"
            >
              Book a free consultation
            </button>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center justify-center gap-2 pt-1 text-sm text-steel transition hover:text-ink"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              {siteConfig.email}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
