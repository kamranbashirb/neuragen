import { ImageResponse } from "next/og";

export const alt = "NEURAGEN — Intelligence. Engineering. Creative Experiences.";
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#05091C",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, rgba(113,150,255,0.35), rgba(5,9,28,0.98) 70%)",
          color: "#F5F7FF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 72,
            width: 680,
            height: 680,
            borderRadius: 9999,
            borderTop: "3px solid #C9DBFF",
            boxShadow: "0 -14px 70px rgba(145,175,255,0.5)",
            background: "radial-gradient(circle at 50% 45%, #040716 40%, #05091C 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "0 80px",
          }}
        >
          <div
            style={{
              fontSize: 16,
              letterSpacing: 6,
              color: "#91AFFF",
              marginBottom: 20,
              textTransform: "uppercase",
            }}
          >
            NEURAGEN STUDIO
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.08,
            }}
          >
            Build Beyond The Expected.
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#A0AAC1",
              marginTop: 22,
              maxWidth: 780,
            }}
          >
            Intelligence. Engineering. Creative Experiences.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
