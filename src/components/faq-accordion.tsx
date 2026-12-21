"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/executive-data";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-white"
            >
              <span
                className={`text-base font-medium tracking-tight sm:text-[17px] ${
                  isOpen ? "text-white" : "text-zinc-200"
                }`}
              >
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-white" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className="pb-5 pr-8 text-sm leading-relaxed text-zinc-400"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
