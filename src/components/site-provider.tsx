"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AccessModal } from "./access-modal";
import { SampleReportModal } from "./sample-report-modal";

interface SiteContextValue {
  openAccessModal: (initialScope?: string) => void;
  openSampleReport: () => void;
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

  const openAccessModal = useCallback((initialScope = "") => {
    setAccessScope(initialScope);
    setAccessOpen(true);
  }, []);

  const openSampleReport = useCallback(() => {
    setReportOpen(true);
  }, []);

  return (
    <SiteContext.Provider value={{ openAccessModal, openSampleReport }}>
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
    </SiteContext.Provider>
  );
}
