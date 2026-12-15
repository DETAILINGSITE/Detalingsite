import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const alt = `${business.name} — premium car detailing`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card; pages inherit it unless a segment defines its own. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "radial-gradient(ellipse at 75% 25%, #3a1414 0%, #0d0d0d 62%)",
          color: "#f3f3f3",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#ff6b6b", textTransform: "uppercase" }}>{business.name}</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, marginTop: 18, maxWidth: 900 }}>{business.tagline}</div>
        <div style={{ fontSize: 30, color: "#b1b4ba", marginTop: 24 }}>{`Book online · ${business.contact.phoneDisplay}`}</div>
      </div>
    ),
    size,
  );
}
