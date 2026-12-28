import { Bodoni_Moda, Jost } from "next/font/google";
import type { ReactNode } from "react";
import { Header, PhoneBar } from "./Chrome";
import { Footer } from "./Footer";
import "./site.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap", variable: "--font-bodoni" });
const jost = Jost({ subsets: ["latin"], display: "swap", variable: "--font-jost" });

/** Header, footer, type and styles for every public page. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`site ${bodoni.variable} ${jost.variable}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <PhoneBar />
    </div>
  );
}
