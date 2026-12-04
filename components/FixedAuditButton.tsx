"use client";

import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAudit } from "@/components/AuditProvider";
import { trackEvent } from "@/lib/analytics";

const STROKE = 2;

export function FixedAuditButton() {
  const { open, openAudit } = useAudit();
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const traceRef = useRef<SVGRectElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Track the button size so the progress border follows its exact shape.
  useEffect(() => {
    if (open) return;
    const node = buttonRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.target.getBoundingClientRect();
      setSize({ w: width, h: height });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [open]);

  // Update the border trace on scroll, without re-rendering.
  useEffect(() => {
    if (open) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const atEnd = max > 0 && max - window.scrollY < 2;
      const progress = atEnd
        ? 1
        : max > 0
          ? Math.min(Math.max(window.scrollY / max, 0), 1)
          : 0;
      if (traceRef.current) {
        traceRef.current.style.strokeDashoffset = `${100 - progress * 100}`;
        traceRef.current.style.opacity = progress > 0.005 ? "1" : "0";
      }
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
  }, [open, pathname, size.w, size.h]);

  if (open) return null;

  const inset = STROKE / 2;
  const rectW = Math.max(size.w - STROKE, 0);
  const rectH = Math.max(size.h - STROKE, 0);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex justify-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          trackEvent("audit_cta_click", { location: "fixed_button" });
          openAudit();
        }}
        className="group pointer-events-auto relative inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(11,18,32,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(11,18,32,0.34)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat"
        aria-label="Open free audit"
      >
        {size.w > 0 ? (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox={`0 0 ${size.w} ${size.h}`}
          >
            <rect
              x={inset}
              y={inset}
              width={rectW}
              height={rectH}
              rx={rectH / 2}
              fill="none"
              strokeWidth={STROKE}
              className="stroke-white/10"
            />
            <rect
              ref={traceRef}
              x={inset}
              y={inset}
              width={rectW}
              height={rectH}
              rx={rectH / 2}
              fill="none"
              strokeWidth={STROKE}
              strokeLinecap="round"
              pathLength={100}
              className="stroke-[#fbbf24] transition-[stroke-dashoffset] duration-150 ease-out motion-reduce:transition-none"
              style={{ strokeDasharray: 100, strokeDashoffset: 100, opacity: 0 }}
            />
          </svg>
        ) : null}

        <span className="relative">Free audit</span>
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-heat text-white transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </button>
    </div>
  );
}
