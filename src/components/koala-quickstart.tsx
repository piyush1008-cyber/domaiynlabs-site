"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useSiteModals } from "./site-provider";

const COMMAND = `git clone https://github.com/DomAiynLabs/KOALA.git\ncd KOALA`;

export function KoalaQuickstart() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useSiteModals();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      showToast("Command copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast("Clipboard unavailable", "info");
    }
  };

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-sm bg-[#0f0f11] text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="text-[12px] text-[#9c9ca5]">Terminal</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy git clone command"
          className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] text-zinc-300 transition-colors hover:text-white"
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
      <pre className="w-full max-w-full overflow-x-auto px-5 py-6 font-mono text-[13px] leading-[1.7] text-zinc-100">
        <code>{COMMAND}</code>
      </pre>
      <p className="border-t border-white/10 px-5 py-3 text-[12px] text-[#7c7c85]">
        Follow the repository README for installation and current CLI usage.
      </p>
    </div>
  );
}
