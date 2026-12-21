"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/lib/executive-data";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#111112]/12 border-y border-[#111112]/12">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-black"
            >
              <span className="text-[16px] font-medium tracking-[-0.01em] text-[#111112]">
                {item.question}
              </span>
              {isOpen ? (
                <Minus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#5c5c63]" />
              ) : (
                <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#5c5c63]" />
              )}
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className="max-w-2xl pb-6 pr-8 text-[15px] leading-relaxed text-[#5c5c63]"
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
