import { ImageResponse } from "next/og";

export const alt = "ZestAI India — AI automation and software development for businesses in Mumbai and across India";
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
          ZESTAI INDIA
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 990 }}>
          <div style={{ color: "#c6e58f", fontSize: 19, letterSpacing: 2, marginBottom: 20 }}>AI AUTOMATION · SOFTWARE DEVELOPMENT</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 70, lineHeight: 1.08, letterSpacing: -2 }}>Let systems move.</div>
          <div style={{ color: "#c6cbd0", fontSize: 26, lineHeight: 1.5, marginTop: 22 }}>For businesses in Mumbai and across India.</div>
        </div>
        <div style={{ width: 150, height: 4, background: "#c6e58f" }} />
      </div>
    ),
    { ...size },
  );
}
