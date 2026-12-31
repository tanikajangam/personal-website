import localFont from "next/font/local";

// The font files live in the repo (both are open source, from Google Fonts) so a build never has to download them.
// The family names are set because globals.css asks for "Open Sans" by name.
export const montserrat = localFont({
  src: "./montserrat-latin.woff2",
  weight: "400 700",
  display: "swap",
  declarations: [{ prop: "font-family", value: "Montserrat" }],
});
export const openSans = localFont({
  src: "./open-sans-latin.woff2",
  weight: "400 700",
  display: "swap",
  declarations: [{ prop: "font-family", value: "'Open Sans'" }],
});
