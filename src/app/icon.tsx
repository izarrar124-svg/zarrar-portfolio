import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 8,
          border: "1.5px solid #4d96ff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 14,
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
