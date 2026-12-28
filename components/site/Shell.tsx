import { Gloock, Jost, Molle } from "next/font/google";
import type { ReactNode } from "react";
import { Header, PhoneBar } from "./Chrome";
import { Footer } from "./Footer";
import "./site.css";

/** Molle is the painted sign: the name and short asides. Gloock is every headline, dish and price. */
const molle = Molle({ subsets: ["latin"], weight: "400", style: "italic", display: "swap", variable: "--font-molle" });
const gloock = Gloock({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", variable: "--font-gloock" });
const jost = Jost({ subsets: ["latin"], display: "swap", variable: "--font-jost" });

/** Header, footer, type and styles for every public page. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`site ${molle.variable} ${gloock.variable} ${jost.variable}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <PhoneBar />
    </div>
  );
}
