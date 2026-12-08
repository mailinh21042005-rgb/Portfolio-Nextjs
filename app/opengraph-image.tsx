import { ImageResponse } from "next/og";

export const alt = "Mai Linh - Portfolio cá nhân";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #020617 0%, #0c192c 55%, #0369a1 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#38bdf8",
          }}
        >
          <div
            style={{
              width: 40,
              height: 3,
              backgroundColor: "#38bdf8",
            }}
          />
          <span>PORTFOLIO CÁ NHÂN</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#ffffff",
            }}
          >
            Mai Linh.
          </div>
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.4,
              color: "#cbd5e1",
              maxWidth: "85%",
            }}
          >
            Giới thiệu bản thân, kỹ năng và các dự án Web, AI & Embedded.
          </div>
        </div>

        {/* Footer domain */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#94a3b8",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
          }}
        >
          <span>portfolionextjs-puce.vercel.app</span>
          <span style={{ color: "#7dd3fc" }}>Next.js • TypeScript • AI</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}