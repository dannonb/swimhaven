import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Headings & logo: chunky, characterful grotesque (variable width axis is used
// for the condensed logo lockup).
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

// Italic accent words in headings.
const accent = Instrument_Serif({
  variable: "--font-accent",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swim Haven | Pool & Spa Service + Repair in Fresno, CA",
  description:
    "Swim Haven provides weekly pool cleaning, spa and hot tub service, equipment repair, green pool cleanups and filter cleaning across Fresno, Clovis and the Central Valley. Call (559) 705-4365 for a free quote.",
  keywords: [
    "pool cleaning Fresno",
    "pool service Clovis",
    "spa service",
    "hot tub cleaning",
    "pool equipment repair",
    "green pool cleanup",
  ],
  openGraph: {
    title: "Swim Haven: Pool + Spa Service + Repair",
    description:
      "Weekly pool cleaning, spa care and equipment repair in the 559. Free quotes: (559) 705-4365.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0e13",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${accent.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
