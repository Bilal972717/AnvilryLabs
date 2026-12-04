import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Clock,
  FileSearch,
} from "lucide-react";
import type { ReactNode } from "react";
import { AuditTrigger } from "@/components/AuditTrigger";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Reveal } from "@/components/Reveal";

/*
 * Shared building blocks that carry the home page design language to every
 * other page: split section headers, hairline numbered rows, icon panels,
 * cards with a copper hover line, check lists and arrow links.
 */

export const btnPrimary =
  "btn-heat inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-ink";
export const btnSecondary =
  "btn-ghost inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-ink";

export function Eyebrow({
  children,
  accent = false,
  className = "",
}: {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  if (accent) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <span className="h-px w-8 bg-heat sm:w-10" aria-hidden="true" />
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-heat-deep">
          {children}
        </p>
      </div>
    );
  }
  return (
    <p
      className={`font-mono text-[11px] uppercase tracking-[0.08em] text-steel ${className}`}
    >
      {children}
    </p>
  );
}

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group/arrow inline-flex items-center gap-1.5 text-sm font-semibold text-brass underline decoration-heat/50 underline-offset-4 transition hover:text-ink hover:decoration-heat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat ${className}`}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform group-hover/arrow:translate-x-0.5"
      />
    </Link>
  );
}

/** Photo backdrop for page heroes: image on the right, white fade where copy sits. */
export function HeroBackdrop({
  image = "/hero-lab.jpg",
  position = "70% 40%",
}: {
  image?: string;
  position?: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.97)_0%,rgba(255,255,255,0.9)_35%,rgba(255,255,255,0.55)_60%,rgba(255,255,255,0.2)_80%,rgba(255,255,255,0.05)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.4)_0%,transparent_25%,transparent_60%,rgba(255,255,255,0.9)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-paper via-paper/70 to-transparent" />
    </div>
  );
}

/** Splits a string title so the part after the first sentence can be highlighted. */
function heroTitle(title: ReactNode, highlight?: string, dark = false) {
  const grad = dark
    ? "bg-linear-to-r from-amber-300 via-amber-400 to-heat bg-clip-text text-transparent"
    : "bg-linear-to-r from-heat-deep via-heat to-amber-600 bg-clip-text text-transparent";
  if (typeof title !== "string") return title;
  let head = title;
  let tail = "";
  if (highlight && title.includes(highlight)) {
    const i = title.lastIndexOf(highlight);
    head = title.slice(0, i);
    tail = highlight + title.slice(i + highlight.length);
  } else {
    const i = title.indexOf(". ");
    if (i > 0 && i < title.length - 2) {
      head = title.slice(0, i + 2);
      tail = title.slice(i + 2);
    }
  }
  if (!tail) return title;
  return (
    <>
      {head}
      <span className={`${grad} italic`}>{tail}</span>
    </>
  );
}

const heroPromises = ["Named contact", "Written scope", "Demo every milestone"];

function HeroPromises({ dark = false }: { dark?: boolean }) {
  return (
    <ul
      className={`mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm ${
        dark ? "text-white/70" : "text-ink-soft"
      }`}
    >
      {heroPromises.map((item) => (
        <li key={item} className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-heat text-white"
          >
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Faint grid texture and a drifting copper glow shared by every hero. */
function HeroDecor({ dark = false }: { dark?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className={`absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent)] ${
          dark ? "opacity-[0.07]" : "opacity-[0.35]"
        }`}
        style={{
          backgroundImage: `linear-gradient(${dark ? "#fff" : "var(--line)"} 1px, transparent 1px), linear-gradient(90deg, ${dark ? "#fff" : "var(--line)"} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />
      <div
        className={`glow-drift absolute -left-32 top-1/3 h-[28rem] w-[28rem] rounded-full blur-3xl ${
          dark ? "bg-heat/30" : "bg-heat/10"
        }`}
      />
      {dark ? (
        <div className="glow-drift absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl [animation-delay:-7s]" />
      ) : null}
    </div>
  );
}

/**
 * Page-top hero in one of three layouts:
 * - "image": photo backdrop fading to white behind the copy (default)
 * - "dark": navy band with copper glows and white type
 * - "split": copy on the left, a framed photo or video with floating chips on the right
 * Every layout highlights the title's second sentence (or `highlight`) in copper
 * and lists the three delivery promises under the actions.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  highlight,
  lead,
  actions,
  aside,
  meta,
  image,
  imagePosition,
  video,
  variant = "image",
  chips = [
    { label: "Progress", value: "Shown weekly" },
    { label: "Handover", value: "Code, assets, docs" },
  ],
  promises = true,
}: {
  image?: string;
  imagePosition?: string;
  /** Video for the split layout; `image` is used as its poster. */
  video?: string;
  variant?: "image" | "dark" | "split";
  chips?: { label: string; value: string }[];
  highlight?: string;
  promises?: boolean;
  crumbs?: Crumb[];
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  meta?: ReactNode;
}) {
  const dark = variant === "dark";
  const split = variant === "split" && !aside;

  const copy = (
    <Reveal>
      {crumbs ? (
        <div className={dark ? "[&_[aria-current]]:text-white [&_nav]:text-white/55 [&_a:hover]:text-white" : ""}>
          <Breadcrumbs items={crumbs} />
        </div>
      ) : null}
      {dark ? (
        <div className={`flex items-center gap-3 ${crumbs ? "mt-8" : ""}`}>
          <span className="h-px w-8 bg-amber-400 sm:w-10" aria-hidden="true" />
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-amber-400">
            {eyebrow}
          </p>
        </div>
      ) : (
        <Eyebrow accent className={crumbs ? "mt-8" : ""}>
          {eyebrow}
        </Eyebrow>
      )}
      <h1
        className={`mt-6 max-w-4xl font-display text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] lg:text-[72px] ${
          dark ? "text-white" : "text-heading"
        }`}
      >
        {heroTitle(title, highlight, dark)}
      </h1>
      {lead ? (
        <p
          className={`mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl ${
            dark ? "text-white/70" : "text-ink-soft"
          }`}
        >
          {lead}
        </p>
      ) : null}
      {meta ? (
        <div className={`mt-5 text-sm ${dark ? "text-white/55" : "text-steel"}`}>{meta}</div>
      ) : null}
      {actions ? (
        <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>
      ) : null}
      {promises ? <HeroPromises dark={dark} /> : null}
    </Reveal>
  );

  if (dark) {
    return (
      <section className="hero-dark relative overflow-hidden bg-forge-navy text-white">
        {image ? (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-kenburns object-cover opacity-25 mix-blend-luminosity"
              style={{ objectPosition: imagePosition ?? "70% 40%" }}
            />
            <div className="absolute inset-0 bg-linear-to-r from-forge-navy via-forge-navy/85 to-forge-navy/30" />
          </div>
        ) : null}
        <HeroDecor dark />
        <div className="heat-bar absolute inset-x-0 bottom-0 h-1" />
        <div
          className={`relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 ${
            aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16" : ""
          }`}
        >
          {copy}
          {aside ? <Reveal delayMs={100}>{aside}</Reveal> : null}
        </div>
      </section>
    );
  }

  if (split) {
    return (
      <section className="relative overflow-hidden border-b border-line bg-workshop">
        <HeroDecor />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {copy}
          <Reveal delayMs={120} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-3 translate-x-4 translate-y-4 rotate-2 rounded-[2rem] border border-heat/30 bg-heat/5"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-forge-navy shadow-2xl sm:aspect-[5/4] lg:aspect-[4/5]">
              {video ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={image}
                  aria-hidden="true"
                >
                  <source src={video.replace(/\.mp4$/, ".webm")} type="video/webm" />
                  <source src={video} type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={image ?? "/hero-lab.jpg"}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="hero-kenburns object-cover"
                  style={{ objectPosition: imagePosition ?? "60% 40%" }}
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-forge-navy/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                In the forge
              </div>
            </div>
            {chips.map((chip, i) => (
              <div
                key={chip.label}
                className={`absolute hidden rounded-2xl border border-line bg-paper-elevated/95 px-4 py-3 shadow-xl backdrop-blur sm:block ${
                  i === 0 ? "-left-6 top-10" : "-right-4 bottom-16"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-steel">
                  {chip.label}
                </p>
                <p className="mt-1 font-display text-base font-bold text-heading">
                  {chip.value}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <HeroBackdrop image={image} position={imagePosition} />
      <HeroDecor />
      <div
        className={`relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 ${
          aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16" : ""
        }`}
      >
        {copy}
        {aside ? <Reveal delayMs={100}>{aside}</Reveal> : null}
      </div>
    </section>
  );
}

/** Section header: eyebrow + heading on the left, supporting text or link on the right. */
export function SectionHeader({
  eyebrow,
  title,
  body,
  aside,
  className = "",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="mt-3 max-w-2xl font-display text-[27px] font-bold tracking-tight text-heading">
          {title}
        </h2>
        {body ? <p className="mt-4 max-w-xl text-base text-steel">{body}</p> : null}
      </div>
      {aside ? <div className="max-w-sm shrink-0 text-base text-steel">{aside}</div> : null}
    </Reveal>
  );
}

/** Shared card shell: the approved "Problems we solve" card style. */
export const cardBase =
  "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper-elevated shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-heat/40 hover:shadow-lg";

/** Large faint number in the card's top-right corner. */
export function CardNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-6 top-5 font-display text-5xl font-bold leading-none text-line transition-colors duration-300 group-hover:text-heat/20 sm:text-6xl"
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** Short copper line at the card's top edge that runs full width on hover. */
export function CardAccent() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-0 h-px w-12 bg-heat transition-all duration-500 group-hover:w-full"
    />
  );
}

/**
 * Numbered items in one of three styles:
 * - "cards": numbered cards in a grid (default)
 * - "steps": a vertical timeline with copper number circles
 * - "rows": editorial hairline rows with a large number on the left
 */
export function NumberedRows({
  items,
  compact = false,
  variant = "cards",
}: {
  items: { title: ReactNode; body?: ReactNode; extra?: ReactNode }[];
  compact?: boolean;
  variant?: "cards" | "steps" | "rows";
}) {
  const num = (i: number) => String(i + 1).padStart(2, "0");
  const titleSize = compact ? "text-xl leading-snug" : "text-2xl";

  if (variant === "steps") {
    return (
      <ol className="relative max-w-3xl">
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-linear-to-b from-heat via-heat/40 to-line"
        />
        {items.map((item, i) => (
          <Reveal key={i} delayMs={Math.min(i * 60, 240)} className="pb-10 last:pb-0">
            <li className="group relative grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-8">
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-heat/40 bg-paper-elevated font-mono text-xs text-heat-deep shadow-[0_0_0_6px_var(--paper)] transition-colors duration-300 group-hover:border-heat group-hover:bg-heat group-hover:text-white">
                {num(i)}
              </span>
              <div className="pt-2">
                <h3 className={`font-display font-bold tracking-tight text-heading ${titleSize}`}>
                  {item.title}
                </h3>
                {item.body ? (
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-steel">{item.body}</p>
                ) : null}
                {item.extra}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    );
  }

  if (variant === "rows") {
    return (
      <div className="border-b border-line">
        {items.map((item, i) => (
          <Reveal
            key={i}
            delayMs={Math.min(i * 60, 240)}
            className={`group relative grid grid-cols-[auto_1fr] gap-x-6 border-t border-line sm:grid-cols-[6rem_1fr_1.2fr] sm:gap-x-10 ${
              compact ? "py-6 sm:py-7" : "py-8 sm:py-10"
            }`}
          >
            <span className="absolute left-0 top-0 h-px w-0 bg-heat transition-all duration-500 group-hover:w-full" />
            <p className="font-display text-4xl font-bold leading-none text-line transition-colors duration-300 group-hover:text-heat sm:text-5xl">
              {num(i)}
            </p>
            <h3 className={`font-display font-bold tracking-tight text-heading ${titleSize}`}>
              {item.title}
            </h3>
            {item.body || item.extra ? (
              <div className="col-start-2 sm:col-start-3">
                {item.body ? (
                  <p className="mt-2 text-base leading-relaxed text-steel sm:mt-0">{item.body}</p>
                ) : null}
                {item.extra}
              </div>
            ) : null}
          </Reveal>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal
          key={i}
          delayMs={Math.min(i * 60, 240)}
          className={`${cardBase} p-7`}
        >
          <CardNumber n={i + 1} />
          <CardAccent />
          <h3 className={`mt-10 pr-14 font-display font-bold tracking-tight text-heading ${titleSize}`}>
            {item.title}
          </h3>
          {item.body ? (
            <p className="mt-3 text-base leading-relaxed text-steel">{item.body}</p>
          ) : null}
          {item.extra}
        </Reveal>
      ))}
    </div>
  );
}

/**
 * Icon items in one of three styles:
 * - "tiles": white numbered cards (default)
 * - "dark": navy tiles with a copper icon and a warm glow on hover
 * - "minimal": no box, a copper bar on the left
 */
export function IconPanel({
  items,
  columns = 4,
  variant = "tiles",
}: {
  items: { icon: LucideIcon; title: ReactNode; body: ReactNode }[];
  columns?: 2 | 3 | 4;
  variant?: "tiles" | "dark" | "minimal";
}) {
  const cols =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 3
        ? "md:grid-cols-3"
        : "sm:grid-cols-2";
  return (
    <div className={`grid ${variant === "minimal" ? "gap-10" : "gap-5"} ${cols}`}>
      {items.map((item, i) => {
        const Icon = item.icon;
        const delay = Math.min(i * 70, 280);

        if (variant === "dark") {
          return (
            <Reveal
              key={i}
              delayMs={delay}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-forge-navy p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-heat/60"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-heat/0 blur-3xl transition-colors duration-500 group-hover:bg-heat/30"
              />
              <div className="relative flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-heat text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-[11px] text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="relative mt-8 font-display text-xl font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/65">{item.body}</p>
            </Reveal>
          );
        }

        if (variant === "minimal") {
          return (
            <Reveal
              key={i}
              delayMs={delay}
              className="group relative border-l-2 border-line pl-6 transition-colors duration-300 hover:border-heat"
            >
              <Icon
                aria-hidden="true"
                className="h-6 w-6 text-heat transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-heading">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-steel">{item.body}</p>
            </Reveal>
          );
        }

        return (
          <Reveal key={i} delayMs={delay} className={`${cardBase} p-7`}>
            <CardNumber n={i + 1} />
            <CardAccent />
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-heat/10 text-heat transition-colors duration-300 group-hover:bg-heat group-hover:text-white">
              <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-6 pr-10 font-display text-xl font-bold tracking-tight text-heading">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-steel">{item.body}</p>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Card with copper hover line and round arrow, as in "What we build". */
export function LinkCard({
  href,
  eyebrow,
  title,
  body,
  children,
  delayMs = 0,
  className = "",
}: {
  href: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  children?: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  return (
    <Reveal
      delayMs={delayMs}
      className={`${cardBase} p-7 sm:p-8 ${className}`}
    >
      <CardAccent />
      <div className="flex items-start justify-between gap-4">
        <div>
          {eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-heat">
              {eyebrow}
            </p>
          ) : null}
          <h3
            className={`font-display text-2xl font-bold leading-snug tracking-tight text-heading ${
              eyebrow ? "mt-3" : ""
            }`}
          >
            <Link
              href={href}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {title}
            </Link>
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition group-hover:border-heat group-hover:bg-heat group-hover:text-white group-has-[a:focus-visible]:outline group-has-[a:focus-visible]:outline-2 group-has-[a:focus-visible]:outline-offset-2 group-has-[a:focus-visible]:outline-heat"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      {body ? (
        <p className="mt-3 max-w-lg text-base leading-relaxed text-steel">{body}</p>
      ) : null}
      {children ? <div className="relative z-10 mt-auto pt-6">{children}</div> : null}
    </Reveal>
  );
}

/** Two-column hairline list with copper check marks. */
export function CheckList({
  items,
  columns = 2,
}: {
  items: ReactNode[];
  columns?: 1 | 2;
}) {
  return (
    <ul
      className={`grid border-b border-line ${columns === 2 ? "sm:grid-cols-2 sm:gap-x-12" : ""}`}
    >
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 border-t border-line py-5">
          <span
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-heat text-white"
            aria-hidden="true"
          >
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="text-base leading-relaxed text-ink-soft">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Small arrow list of links, used for "keep reading" style blocks. */
export function ArrowLinkList({
  items,
  columns = 1,
}: {
  items: { href: string; label: ReactNode }[];
  columns?: 1 | 2 | 3;
}) {
  const cols =
    columns === 3
      ? "sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-10"
      : columns === 2
        ? "sm:grid-cols-2 sm:gap-x-10"
        : "";
  return (
    <ul className={`grid border-b border-line ${cols}`}>
      {items.map((item) => (
        <li key={item.href} className="border-t border-line">
          <Link
            href={item.href}
            className="group/item flex items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat"
          >
            <span className="font-display text-lg font-bold tracking-tight text-heading transition group-hover/item:text-heat-deep">
              {item.label}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-steel transition group-hover/item:translate-x-1 group-hover/item:text-heat"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Heading on top, content below, as in "Who we help". */
export function SplitSection({
  eyebrow,
  title,
  body,
  action,
  children,
  className = "bg-workshop",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative overflow-hidden py-20 sm:py-28 ${className}`}>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="mt-3 font-display text-[27px] font-bold tracking-tight text-heading">
            {title}
          </h2>
          {body ? <p className="mt-4 max-w-md text-base text-steel">{body}</p> : null}
          {action ? <div className="mt-8">{action}</div> : null}
        </Reveal>
        <div>{children}</div>
      </div>
    </section>
  );
}

/** Shell for a full-width section with the standard container. */
export function Section({
  children,
  className = "bg-workshop",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative overflow-hidden py-20 sm:py-28 ${className}`}>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

/** Dark call-to-action panel with two action tiles. Used on every page. */
export function CtaPanel({
  eyebrow = "Software, properly forged.",
  title,
  body,
  location = "cta_panel",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  location?: string;
}) {
  const tile =
    "group/tile relative flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition duration-300 hover:-translate-y-0.5 hover:border-heat/60 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat";
  return (
    <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-white shadow-[0_30px_80px_rgba(11,18,32,0.25)] sm:px-12 sm:py-16">
      <div className="noise-overlay absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-heat/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-heat/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 heat-bar" />

      <div className="relative grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-heat sm:w-10" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-amber-400">
              {eyebrow}
            </p>
          </div>
          <h2 className="mt-6 max-w-xl font-display text-[27px] font-bold leading-[1.02] tracking-tight text-white">
            {title}
          </h2>
          {body ? (
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/65 sm:text-lg">
              {body}
            </p>
          ) : null}
        </div>

        <div className="grid gap-3">
          <ConsultationTrigger location={location} className={tile}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-heat text-white">
              <CalendarCheck aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="flex-1">
              <span className="block font-display text-lg font-bold tracking-tight text-white">
                Book a free consultation
              </span>
              <span className="mt-0.5 block text-sm text-white/60">
                A short call on goals, approach and fit.
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-white/50 transition duration-300 group-hover/tile:rotate-45 group-hover/tile:text-amber-400"
            />
          </ConsultationTrigger>
          <AuditTrigger location={location} className={tile}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-amber-400">
              <FileSearch aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="flex-1">
              <span className="block font-display text-lg font-bold tracking-tight text-white">
                Get my free audit
              </span>
              <span className="mt-0.5 block text-sm text-white/60">
                Speed, SEO and structure, fixes first.
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-white/50 transition duration-300 group-hover/tile:rotate-45 group-hover/tile:text-amber-400"
            />
          </AuditTrigger>
          <p className="mt-2 flex items-center gap-2 text-sm text-white/50">
            <Clock aria-hidden="true" className="h-4 w-4" />
            We reply within one working day.
          </p>
        </div>
      </div>
    </div>
  );
}
