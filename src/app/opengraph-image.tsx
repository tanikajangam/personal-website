import { ImageResponse } from "next/og";

export const alt = "Tanika Jangam, AI Engineer at Locality";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when the site is shared as a link.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#2C2F34", color: "#D3D3D3" }}>
        <div style={{ display: "flex", fontSize: 92, color: "#ffffff" }}>Tanika Jangam</div>
        <div style={{ display: "flex", fontSize: 46, marginTop: 14, color: "#A36BC0" }}>AI Engineer at Locality, New York City</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 50 }}>tanikajangam.com</div>
      </div>
    ),
    size
  );
}
