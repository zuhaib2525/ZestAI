import { ImageResponse } from "next/og";

export const alt = "ZestAI — AI-native managed operations for finance, freight and compliance teams";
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
          padding: "66px 76px",
          background: "#101b24",
          color: "#f8f5ed",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#c6e58f", fontSize: 26, fontWeight: 700, letterSpacing: 3 }}>
          <span style={{ width: 18, height: 18, borderRadius: 18, background: "#c6e58f" }} />
          ZESTAI
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 990 }}>
          <div style={{ color: "#c6e58f", fontSize: 19, letterSpacing: 2, marginBottom: 20 }}>AI-NATIVE MANAGED OPERATIONS</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 58, lineHeight: 1.08, letterSpacing: -2 }}>Critical work, handled end to end.</div>
          <div style={{ color: "#c6cbd0", fontSize: 26, lineHeight: 1.5, marginTop: 22 }}>Finance · freight · security compliance · Mumbai, India</div>
        </div>
        <div style={{ width: 150, height: 4, background: "#c6e58f" }} />
      </div>
    ),
    { ...size },
  );
}
