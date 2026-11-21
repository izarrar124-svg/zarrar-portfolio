import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#060a11",
          borderRadius: 36,
          border: "6px solid #4d96ff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.06em",
            color: "#4d96ff",
            lineHeight: 1,
          }}
        >
          ZA
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
