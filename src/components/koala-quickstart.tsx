"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { useSiteModals } from "./site-provider";

const TABS = [
  {
    id: "clone",
    label: "Repository",
    code: `git clone https://github.com/DomAiynLabs/KOALA.git\ncd KOALA`,
    note: "Inspect the open-source repository and follow the README for current environment setup.",
  },
  {
    id: "workflow",
    label: "Workflow",
    code: `# Core assessment workflow\n1. Target model & system prompt\n2. Run adversarial probe suite\n3. Export structured review findings`,
    note: "Illustrative high-level workflow. Refer to the Koala GitHub repository for exact CLI flags.",
  },
] as const;

export function KoalaQuickstart() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]["id"]>("clone");
  const [copied, setCopied] = useState(false);
  const { showToast } = useSiteModals();

  const current = TABS.find((t) => t.id === activeTab) || TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      showToast("Command copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast("Clipboard unavailable in this context", "info");
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-black/15 bg-[#0f1115] text-zinc-100 shadow-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <Terminal className="h-3.5 w-3.5" />
            <span>Koala</span>
          </span>
          <div role="tablist" aria-label="Koala quickstart tabs" className="flex items-center gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setCopied(false);
                }}
                className={`cursor-pointer rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-white/12 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy snippet"
          className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-xs text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto px-5 py-5 font-mono text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
        <code>{current.code}</code>
      </pre>

      <div className="border-t border-white/10 bg-[#0b0d10] px-5 py-3 text-[11px] text-zinc-400">
        {current.note}
      </div>
    </div>
  );
}
