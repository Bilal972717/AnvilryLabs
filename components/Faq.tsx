"use client";

import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { homeFaqs, type FaqItem } from "@/lib/faqs";

export function Faq({ items = homeFaqs }: { items?: FaqItem[] }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.q}>
            <button
              type="button"
              id={buttonId}
              className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                {item.q}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition ${
                  isOpen
                    ? "border-heat bg-heat text-white"
                    : "border-line text-ink"
                }`}
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen ? true : undefined}
              className={`grid transition-[grid-template-rows] duration-300 ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-12 text-base leading-relaxed text-steel">
                  {item.a}
                  {item.link ? (
                    <>
                      {" "}
                      <Link
                        href={item.link.href}
                        className="font-semibold text-brass underline decoration-heat/60 underline-offset-4 hover:text-ink"
                      >
                        {item.link.label} →
                      </Link>
                    </>
                  ) : null}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
