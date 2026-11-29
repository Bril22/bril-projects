import { ImageResponse } from "next/og";

import { SITE } from "@/content/site";

export const alt = `${SITE.name}, ${SITE.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 85% 0%, #3a300f, #0a0908 60%)",
          color: "#f5f0e6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, color: "#b8b0a0" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#c9a227" }} />
          {`${SITE.name}, ${SITE.role.toLowerCase()}`}
        </div>
        <div style={{ fontSize: 68, lineHeight: 1.15, letterSpacing: -2, textWrap: "balance" }}>{SITE.headline}</div>
        <div style={{ fontSize: 30, color: "#c9a227" }}>{SITE.domain}</div>
      </div>
    ),
    size,
  );
}
