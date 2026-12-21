"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SelectMenuProps {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  ariaLabel: string;
  id?: string;
  icon?: React.ReactNode;
  heightClass?: string;
}

export function SelectMenu({
  value,
  onChange,
  options,
  ariaLabel,
  id,
  icon,
  heightClass = "h-11",
}: SelectMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const idx = options.indexOf(value);
      const nextIdx =
        e.key === "ArrowDown"
          ? (idx + 1) % options.length
          : (idx - 1 + options.length) % options.length;
      onChange(options[nextIdx]);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={`flex ${heightClass} w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-[#090a0c] px-3.5 text-left text-sm text-zinc-100 transition-colors focus:outline-none ${
          open ? "border-slate-400" : "border-white/15 hover:border-white/30"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {icon && <span className="shrink-0 text-zinc-500">{icon}</span>}
          <span className="truncate">{value}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 z-30 mt-1.5 max-h-60 overflow-y-auto rounded-md border border-white/15 bg-[#12141a] p-1 shadow-2xl"
        >
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <li key={opt} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded px-3 py-2 text-left text-sm transition-colors ${
                    selected
                      ? "bg-white/10 font-medium text-white"
                      : "text-zinc-300 hover:bg-white/6 hover:text-white"
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0 text-zinc-200" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
