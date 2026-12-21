import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site-config";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#090a0c",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              border: "2px solid rgba(255,255,255,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 10, height: 10, background: "#ffffff" }} />
          </div>
          <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em" }}>
            {SITE.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 940 }}>
          <span
            style={{
              fontSize: 18,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#a1a1aa",
            }}
          >
            AI Security &amp; Assurance Infrastructure
          </span>
          <h1
            style={{
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Infrastructure for trustworthy AI.
          </h1>
          <p style={{ fontSize: 26, color: "#a1a1aa", margin: 0 }}>
            Bayora for enterprise AI assurance · Koala for open-source AI security
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
            fontSize: 20,
            color: "#a1a1aa",
          }}
        >
          <span>Build with Koala. Scale with Bayora.</span>
          <span>www.domaiynlabs.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
