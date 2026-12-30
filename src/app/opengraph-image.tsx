import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";

export const alt = "Johnru Bajenting | Enjanurr — Full-Stack Web Developer";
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
          backgroundColor: "#09090b",
          padding: "72px",
          border: "2px solid #27272a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: "#10b981",
            }}
          />
          <span
            style={{
              fontSize: "24px",
              color: "#34d399",
              letterSpacing: "0.06em",
            }}
          >
            FULL-STACK WEB DEVELOPER
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {SITE_CONFIG.fullTitle}
          </div>

          <div
            style={{
              fontSize: "30px",
              color: "#a1a1aa",
              lineHeight: 1.4,
            }}
          >
            Booking systems · Small business websites · Dashboards &amp; admin
            tools · Bug fixes
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#71717a",
          }}
        >
          <span>React · Next.js · TypeScript · Express · PostgreSQL</span>
          <span>Live demos on request</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
