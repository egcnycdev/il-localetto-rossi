import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RestaurantJsonLd } from "@/components/StructuredData";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RestaurantJsonLd />
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
