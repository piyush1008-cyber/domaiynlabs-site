"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import { AccessModal } from "./access-modal";
import { SampleReportModal } from "./sample-report-modal";

interface ToastItem {
  id: number;
  message: string;
  tone: "success" | "info";
}

interface SiteContextValue {
  openAccessModal: (initialScope?: string) => void;
  openSampleReport: () => void;
  showToast: (message: string, tone?: "success" | "info") => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSiteModals() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteModals must be used inside SiteProvider");
  }
  return ctx;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [accessOpen, setAccessOpen] = useState(false);
  const [accessScope, setAccessScope] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, tone: "success" | "info" = "success") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const openAccessModal = useCallback((initialScope = "") => {
    setAccessScope(initialScope);
    setAccessOpen(true);
  }, []);

  const openSampleReport = useCallback(() => {
    setReportOpen(true);
  }, []);

  return (
    <SiteContext.Provider value={{ openAccessModal, openSampleReport, showToast }}>
      {children}

      <AccessModal
        open={accessOpen}
        initialScope={accessScope}
        onClose={() => setAccessOpen(false)}
      />

      <SampleReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onRequestAccess={() => {
          setReportOpen(false);
          setAccessScope("Requesting a tailored Bayora AI security assessment report.");
          setAccessOpen(true);
        }}
      />

      {/* Global formal toast stack */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="print-hidden pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-md border border-white/15 bg-[#12141a]/95 px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-2xl backdrop-blur-md"
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            ) : (
              <Info className="h-3.5 w-3.5 shrink-0 text-slate-300" />
            )}
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              aria-label="Dismiss notification"
              className="ml-1 cursor-pointer text-zinc-500 transition-colors hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </SiteContext.Provider>
  );
}
