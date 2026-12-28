import type { Metadata, Viewport } from "next";
import { Gilda_Display, Figtree } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const gilda = Gilda_Display({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-gilda",
});

const figtree = Figtree({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Il Localetto Rossi · Italian across from UNM, Albuquerque",
    template: "%s · Il Localetto Rossi",
  },
  description:
    "Red walls, checkered cloths and generous Italian plates, right across from UNM in Albuquerque. See the menu, order pickup or call 505-355-5953.",
  openGraph: {
    type: "website",
    siteName: "Il Localetto Rossi",
    title: "Il Localetto Rossi",
    description: "Red walls, checkered cloths and generous Italian plates, right across from UNM.",
    images: [{ url: "/images/share.jpg", width: 1200, height: 630, alt: "Il Localetto Rossi: three plates of pasta and chicken Marsala on a red checkered cloth" }],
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
