import { ImageResponse } from "next/og";

export const alt = "Exor-Innovation — Building Tomorrow. Today.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 80% 10%, #0e4a5f 0%, #052033 55%, #031524 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, border: "4px solid #22e1ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: "#22e1ff", fontWeight: 800 }}>X</div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: 8 }}>EXO</div>
          <div style={{ fontSize: 26, color: "#7eeaff", marginLeft: 12 }}>Exor-Innovation</div>
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, marginTop: 50, lineHeight: 1.05 }}>Building Tomorrow.</div>
        <div style={{ fontSize: 92, fontWeight: 800, color: "#22e1ff", lineHeight: 1.05 }}>Today.</div>
        <div style={{ fontSize: 30, color: "#a9bccd", marginTop: 36 }}>AI · Web · Mobile · FinTech · Automation · UI/UX</div>
      </div>
    ),
    size,
  );
}
