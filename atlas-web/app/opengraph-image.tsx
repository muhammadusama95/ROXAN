import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dynamic OG image so social/link previews are always on-brand and current. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0d12",
          padding: 80,
          color: "#f2f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700 }}>Atlas</div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
          Scale your operations without scaling headcount.
        </div>
        <div style={{ fontSize: 28, color: "#b4becc" }}>
          AI-run workflows in production in 90 days — savings proven before you scale.
        </div>
      </div>
    ),
    size
  );
}
