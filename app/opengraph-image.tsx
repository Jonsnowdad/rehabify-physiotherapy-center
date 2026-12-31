import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt =
  "Rehabify Physiotherapy Clinic — Makronia, Sagar, Madhya Pradesh";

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
          backgroundColor: "#102B25",
          color: "#F6F3EC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                border: "2px solid rgba(169, 185, 165, 0.4)",
                backgroundColor: "#173B32",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 700,
                color: "#F6F3EC",
              }}
            >
              R
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                REHABIFY
              </span>
              <span
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#A9B9A5",
                  marginTop: "2px",
                }}
              >
                PHYSIOTHERAPY CLINIC
              </span>
            </div>
          </div>

          <span
            style={{
              fontSize: "15px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A9B9A5",
            }}
          >
            ENGLISH · HINDI
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "880px" }}>
          <span
            style={{
              fontSize: "16px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#B87960",
              marginBottom: "18px",
              fontWeight: 600,
            }}
          >
            PHYSIOTHERAPY · MOVEMENT · REHABILITATION
          </span>
          <span
            style={{
              fontSize: "62px",
              fontWeight: 600,
              lineHeight: 1.08,
              color: "#F6F3EC",
            }}
          >
            Movement is where life begins again.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(169, 185, 165, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A9B9A5",
          }}
        >
          <span>Makronia, Sagar, Madhya Pradesh</span>
          <span style={{ color: "#F6F3EC" }}>Direct WhatsApp &amp; Phone Enquiry</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
