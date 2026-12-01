import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#121210",
          color: "#faf7f2",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#b5ac9e" }}>
          {SITE.tagline}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 92,
            lineHeight: 1.1,
          }}
        >
          <div>I build with AI and</div>
          <div style={{ color: "#b5ac9e" }}>teach people how.</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #524d48",
            paddingTop: 32,
            fontSize: 30,
          }}
        >
          <div>{SITE.name}</div>
          <div style={{ color: "#b5ac9e" }}>andrewmswan.com</div>
        </div>
      </div>
    ),
    size
  );
}
