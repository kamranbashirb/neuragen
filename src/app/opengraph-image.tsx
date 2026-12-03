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
          backgroundColor: "#030108",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(139,92,246,0.34), rgba(38,22,74,0.65) 45%, #030108 80%)",
          color: "#FFFFFF",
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
            borderTop: "2px solid #C4ABE4",
            boxShadow: "0 -14px 70px rgba(139,92,246,0.5)",
            background: "radial-gradient(circle at 50% 45%, #090517 40%, #030108 100%)",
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
              color: "#C4ABE4",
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
            Build beyond the expected.
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#A89DC2",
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
