import { ImageResponse } from "next/og";
import { getProject } from "@/lib/projects";

export const alt = "Chi tiết dự án";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  const title = project?.title ?? "Dự án cá nhân";
  const description =
    project?.description ?? "Chi tiết dự án trong portfolio của Mai Linh.";
  const tags = project?.tags ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 60%, #075985 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#38bdf8",
          }}
        >
          <span>DỰ ÁN / 03</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "#cbd5e1",
              maxWidth: "90%",
            }}
          >
            {description}
          </div>
        </div>

        {/* Hàng hiển thị tags công nghệ */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                padding: "8px 20px",
                borderRadius: "9999px",
                fontSize: 20,
                fontWeight: 600,
                color: "#7dd3fc",
                backgroundColor: "rgba(14, 165, 233, 0.15)",
                border: "1px solid rgba(56, 189, 248, 0.35)",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}