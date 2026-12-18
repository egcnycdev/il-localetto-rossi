import type { Metadata, Viewport } from "next";
import { Gilda_Display, Figtree } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const gilda = Gilda_Display({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gilda",
});

const figtree = Figtree({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Il Localetto Rossi · Family-style Italian in Albuquerque",
    template: "%s · Il Localetto Rossi",
  },
  description:
    "Warm, affordable, family-style Italian across from UNM in Albuquerque. Generous plates, a warm welcome, and a table for you.",
  openGraph: {
    type: "website",
    siteName: "Il Localetto Rossi",
    title: "Il Localetto Rossi · Family-style Italian in Albuquerque",
    description:
      "Generous Italian plates, a warm welcome, and a table for you. Right across from UNM.",
    url: SITE_URL,
    images: [{ url: "/images/penne-pasta.jpg", width: 1200, height: 900, alt: "Penne pasta at Il Localetto Rossi" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f1e6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gilda.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
