import { ImageResponse } from "next/og";

export const alt =
  "RAMKISHOR M B — AI, Robotics & Embedded Systems Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #070B14 0%, #0B1120 60%, #0F172A 100%)",
          color: "#F8FAFC",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "#0B1120",
                border: "2px solid #22D3EE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                color: "#22D3EE",
              }}
            >
              RM
            </div>
            <span
              style={{
                fontSize: "18px",
                color: "#94A3B8",
                letterSpacing: "0.08em",
              }}
            >
              ENGINEERING PORTFOLIO
            </span>
          </div>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(34, 211, 238, 0.4)",
              background: "rgba(6, 182, 212, 0.12)",
              color: "#22D3EE",
              fontSize: "16px",
            }}
          >
            Class of 2028 · CGPA 9.54 / 10
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            RAMKISHOR M B
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: "#22D3EE",
            }}
          >
            AI, Robotics & Embedded Systems Engineer
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#CBD5E1",
              marginTop: "6px",
            }}
          >
            B.Tech CSE (Medical Engineering) · SRM Institute of Science &
            Technology, Trichy
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            fontSize: "18px",
            color: "#93C5FD",
          }}
        >
          <span>ForgeSight</span>
          <span>·</span>
          <span>CLAVE</span>
          <span>·</span>
          <span>RHYTHM — TRACE</span>
          <span>·</span>
          <span>FraudGuard</span>
          <span>·</span>
          <span>BioChemX</span>
          <span>·</span>
          <span>RoboTraverse</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
