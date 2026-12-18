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
          borderRadius: 8,
          background: "linear-gradient(135deg, #59c3ff 0%, #a6e1ff 100%)",
          color: "#05121c",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        MI
      </div>
    ),
    { ...size }
  );
}
