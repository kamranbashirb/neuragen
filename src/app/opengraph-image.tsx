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
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% 10%, rgba(255,255,255,0.12), #000000 75%)",
          color: "#F5F5F7",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
          position: "relative",
        }}
      >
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
              fontSize: 18,
              letterSpacing: 1,
              color: "#2997FF",
              marginBottom: 18,
              fontWeight: 600,
            }}
          >
            NeuraGen Studio
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1.08,
            }}
          >
            Build beyond the expected.
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#A1A1A6",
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
