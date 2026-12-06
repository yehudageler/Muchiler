import { ImageResponse } from "next/og";

export const alt = "מוצ׳ילר - דרום ומרכז אמריקה ומועדון מוצ׳יקארד";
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
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #0f2f54 0%, #135d94 60%, #1b5694 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row: Golden MUCHICARD Badge + Portal Year Tag */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#f6c915",
              color: "#0f172a",
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: "0.08em",
              padding: "12px 26px",
              borderRadius: 999,
            }}
          >
            MUCHICARD
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              border: "1px solid rgba(255, 255, 255, 0.28)",
              color: "#e0f2fe",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.06em",
              padding: "10px 22px",
              borderRadius: 999,
            }}
          >
            OFFICIAL BACKPACKER PORTAL
          </div>
        </div>

        {/* Center Brand Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 900,
              letterSpacing: "0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            MUCHILER.CO.IL
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#bae6fd",
            }}
          >
            SOUTH & CENTRAL AMERICA TRAVEL PORTAL
          </div>
        </div>

        {/* Bottom Metric Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          {["27 COUNTRIES", "800+ VIP DISCOUNTS", "2026-2027 GUIDES"].map(
            (pill) => (
              <div
                key={pill}
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "rgba(255, 255, 255, 0.14)",
                  border: "2px solid rgba(255, 255, 255, 0.25)",
                  color: "#ffffff",
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.05em",
                  padding: "14px 26px",
                  borderRadius: 18,
                }}
              >
                {pill}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
