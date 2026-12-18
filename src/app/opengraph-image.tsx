import { ImageResponse } from "next/og";

export const alt = "Mustafa Ince — Backend Developer (.NET / ASP.NET Core)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const STACK_PILLS = [
  "C#",
  "ASP.NET Core",
  "Web API",
  "EF Core",
  "SQL Server",
  "PostgreSQL",
  "Docker",
  "Linux",
];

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
          backgroundColor: "#06090d",
          color: "#e8eef4",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 56,
            bottom: 56,
            width: 8,
            backgroundColor: "#59c3ff",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 26,
            }}
          >
            <span
              style={{
                color: "#59c3ff",
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: "0.04em",
              }}
            >
              $ whoami
            </span>
            <span
              style={{
                color: "#3ef08f",
                fontSize: 20,
                fontWeight: 600,
                border: "1px solid rgba(62, 240, 143, 0.4)",
                backgroundColor: "rgba(62, 240, 143, 0.08)",
                borderRadius: 999,
                padding: "6px 18px",
              }}
            >
              Interactive 2D Portfolio + CV
            </span>
          </div>

          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              marginBottom: 18,
            }}
          >
            Mustafa Ince
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 34,
              fontWeight: 600,
              color: "#c3cfdb",
              marginBottom: 22,
            }}
          >
            <span>Backend Developer</span>
            <span style={{ margin: "0 14px", color: "#8796a8" }}>/</span>
            <span style={{ color: "#59c3ff" }}>.NET &amp; ASP.NET Core</span>
          </div>

          <div
            style={{
              fontSize: 23,
              color: "#8796a8",
              maxWidth: 920,
              lineHeight: 1.45,
            }}
          >
            RESTful Web APIs, Entity Framework Core, SQL Server, PostgreSQL &amp;
            Dockerized Linux deployments.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {STACK_PILLS.map((tech, idx) => (
              <span
                key={tech}
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  padding: "8px 18px",
                  borderRadius: 10,
                  color: idx < 6 ? "#59c3ff" : "#c3cfdb",
                  backgroundColor:
                    idx < 6
                      ? "rgba(89, 195, 255, 0.09)"
                      : "rgba(160, 180, 200, 0.08)",
                  border:
                    idx < 6
                      ? "1px solid rgba(89, 195, 255, 0.42)"
                      : "1px solid rgba(160, 180, 200, 0.25)",
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(160, 180, 200, 0.16)",
              paddingTop: 20,
              fontSize: 20,
              color: "#8796a8",
            }}
          >
            <span>github.com/mstfnce</span>
            <span>Istanbul · Software Engineering</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
