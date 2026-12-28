import localFont from "next/font/local";
import Meting from "@/src/site/Meting";
import { GELDIGE_ID } from "@/src/site/meet";

// Lettertypes staan in het project zelf (SIL Open Font License): geen verzoeken naar Google bij een bezoek.
const kop = localFont({ src: "../src/fonts/montserrat.woff2", weight: "100 900", variable: "--f-kop", display: "swap" });
const tekst = localFont({ src: "../src/fonts/open-sans.woff2", weight: "300 800", variable: "--f-tekst", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.mastervalue.be"),
  title: { default: "Bedrijfswaarde verhogen en uw kmo verkoopklaar maken | MASTER VALUE", template: "%s | MASTER VALUE" },
  description:
    "Hoe sterk is uw onderneming zonder u? Doe de gratis Value Scan op twaalf domeinen en ontdek welke drie verbeteringen eerst aandacht verdienen.",
  openGraph: { siteName: "MASTER VALUE", locale: "nl_BE", type: "website" },
};

export const viewport = { themeColor: "#2c2c2c" };

// Alleen een Measurement ID (G-...) werkt; een GTM-... van Tag Manager niet.
const GA_ID = String(process.env.GA_ID || "").trim();

export default function RootLayout({ children }) {
  return (
    <html lang="nl-BE" className={`${kop.variable} ${tekst.variable}`}>
      <body>
        {children}
        {GELDIGE_ID.test(GA_ID) && <Meting id={GA_ID} />}
      </body>
    </html>
  );
}
