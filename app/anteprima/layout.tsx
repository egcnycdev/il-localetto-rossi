import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header, PhoneBar } from "@/components/site/Chrome";
import { RestaurantJsonLd } from "@/components/StructuredData";
import "@/components/site/site.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap", variable: "--font-bodoni" });
const jost = Jost({ subsets: ["latin"], display: "swap", variable: "--font-jost" });

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`site ${bodoni.variable} ${jost.variable}`}>
      <RestaurantJsonLd />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <PhoneBar />
    </div>
  );
}
