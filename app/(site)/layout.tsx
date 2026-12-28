import type { Viewport } from "next";
import { Shell } from "@/components/site/Shell";
import { RestaurantJsonLd } from "@/components/StructuredData";

export const viewport: Viewport = { themeColor: "#c4161c" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <RestaurantJsonLd />
      {children}
    </Shell>
  );
}
