import { ImageResponse } from "next/og";

export const alt = "Kancelaria Web – strony internetowe dla kancelarii prawnych";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Text without Polish diacritics: the built-in font is enough.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#12161c",
          color: "#f1ede6",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>
          Kancelaria&nbsp;<span style={{ color: "#c8a96a" }}>Web</span>
        </div>
        <div style={{ marginTop: 40, fontSize: 76, lineHeight: 1.1, maxWidth: 900 }}>
          Strony internetowe dla kancelarii prawnych
        </div>
        <div style={{ marginTop: 40, width: 120, height: 4, background: "#c8a96a" }} />
      </div>
    ),
    size,
  );
}
