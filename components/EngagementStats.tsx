"use client";

import { Check, Layers, ListOrdered, Receipt, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Stat = {
  value: number;
  title: string;
  label: string;
  icon: LucideIcon;
  visual: (active: boolean) => ReactNode;
};

const serviceLines = ["Bespoke", "Accelerated", "Managed", "Findability"];

const stats: Stat[] = [
  {
    value: 6,
    title: "Stages",
    label: "Each with a visible output",
    icon: ListOrdered,
    visual: (active) => (
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 flex-1 rounded-full bg-white/10 transition-colors duration-500"
            style={{
              backgroundColor: active ? "var(--heat)" : undefined,
              transitionDelay: active ? `${300 + i * 120}ms` : "0ms",
            }}
          />
        ))}
      </div>
    ),
  },
  {
    value: 4,
    title: "Service lines",
    label: "One standard throughout",
    icon: Layers,
    visual: (active) => (
      <div className="flex flex-wrap gap-1.5" aria-hidden="true">
        {serviceLines.map((line, i) => (
          <span
            key={line}
            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-all duration-500 ${
              active
                ? "border-heat/50 bg-heat/15 text-amber-400"
                : "border-white/10 text-white/40"
            }`}
            style={{ transitionDelay: active ? `${300 + i * 120}ms` : "0ms" }}
          >
            {line}
          </span>
        ))}
      </div>
    ),
  },
  {
    value: 1,
    title: "Named contact",
    label: "On every project",
    icon: UserRound,
    visual: (active) => (
      <div
        className={`inline-flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 transition-all duration-500 ${
          active ? "border-heat/50 bg-heat/15" : "border-white/10"
        }`}
        style={{ transitionDelay: active ? "400ms" : "0ms" }}
        aria-hidden="true"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-heat text-white">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
        <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.06em] text-white/70">
          Direct line, always
        </span>
      </div>
    ),
  },
  {
    value: 0,
    title: "Hidden costs",
    label: "Changes quoted first",
    icon: Receipt,
    visual: (active) => (
      <div
        className="flex items-center justify-between rounded-lg border border-dashed border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em]"
        aria-hidden="true"
      >
        <span className="text-white/50">Unquoted extras</span>
        <span
          className={`transition-colors duration-500 ${active ? "text-amber-400" : "text-white/40"}`}
          style={{ transitionDelay: active ? "400ms" : "0ms" }}
        >
          None
        </span>
      </div>
    ),
  },
];

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, inView] as const;
}

function CountUp({ to, active }: { to: number; active: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || to === 0) {
      node.textContent = String(to);
      return;
    }
    const start = performance.now();
    const duration = 900 + to * 120;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = String(Math.round(eased * to));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, to]);

  return <span ref={ref}>0</span>;
}

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden py-2" aria-hidden="true">
      <div
        className={`marquee-track flex w-max items-center gap-3 whitespace-nowrap px-3 ${
          reverse ? "marquee-reverse" : ""
        }`}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/60 transition hover:border-heat/60 hover:text-amber-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-heat/80" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function EngagementStats({ stack }: { stack: string[] }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const half = Math.ceil(stack.length / 2);

  return (
    <section className="relative overflow-hidden border-y border-line bg-forge-navy text-white">
      <div className="heat-bar absolute inset-x-0 top-0 h-px" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 80% at 50% 30%, black, transparent)",
        }}
      />
      <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-heat/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-heat/10 blur-3xl" />

      <div ref={ref} className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-heat sm:w-10" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-amber-400">
                Built into every engagement
              </p>
            </div>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              The numbers we hold{" "}
              <span className="bg-linear-to-r from-amber-400 to-heat bg-clip-text text-transparent">
                ourselves to.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/60">
            Not marketing figures. Commitments written into every Blueprint.
          </p>
        </div>

        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-heat/50 hover:bg-white/[0.06] ${
                  inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                } motion-reduce:translate-y-0 motion-reduce:opacity-100`}
                style={{ transitionDelay: inView ? `${i * 100}ms` : "0ms" }}
              >
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-heat transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-start justify-between">
                  <dt className="sr-only">{stat.title}</dt>
                  <p
                    className="font-display text-6xl font-medium leading-none tracking-tight text-white sm:text-7xl"
                    aria-hidden="true"
                  >
                    <CountUp to={stat.value} active={inView} />
                  </p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-heat/15 text-amber-400 transition-colors duration-300 group-hover:bg-heat group-hover:text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                </div>
                <dd className="mt-6">
                  <span className="sr-only">{stat.value} </span>
                  <span className="block text-base font-semibold text-white">{stat.title}</span>
                  <span className="mt-1 block text-sm text-white/55">{stat.label}</span>
                </dd>
                <div className="mt-6 border-t border-white/10 pt-5">{stat.visual(inView)}</div>
              </div>
            );
          })}
        </dl>
      </div>

      <div className="relative border-t border-white/10 py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-forge-navy to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-forge-navy to-transparent sm:w-32" />
        <Marquee items={stack.slice(0, half)} />
        <Marquee items={stack.slice(half)} reverse />
        <p className="sr-only">Our stack includes: {stack.join(", ")}.</p>
      </div>
    </section>
  );
}
