import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { MenuTabs, type MenuGroup } from "@/components/MenuTabs";
import { MENU, BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menus",
  description:
    "Italian favorites, build-your-own pasta and something sweet at Il Localetto Rossi. See the full menu and order pickup on Toast.",
};

function cat(name: string) {
  return MENU.categories.find((c) => c.name === name);
}

export default function MenusPage() {
  const groups: MenuGroup[] = [
    { id: "starters", label: "Starters", categories: [cat("Chef Specials"), cat("Appetizers"), cat("Zuppa & Insalate")].filter(Boolean) as MenuGroup["categories"] },
    { id: "pasta-mains", label: "Pasta & Mains", categories: [cat("Classic Dishes"), cat("Main Courses"), cat("Build Your Own Pasta"), cat("Protein Add-ons")].filter(Boolean) as MenuGroup["categories"] },
    { id: "desserts", label: "Desserts", categories: [cat("Desserts")].filter(Boolean) as MenuGroup["categories"] },
    { id: "drinks", label: "Drinks", categories: [cat("Beverages")].filter(Boolean) as MenuGroup["categories"] },
    { id: "kids", label: "Kids", categories: [cat("Kids Menu")].filter(Boolean) as MenuGroup["categories"] },
    { id: "lunch", label: "Lunch", categories: MENU.lunch.categories },
    { id: "catering", label: "Catering", categories: MENU.catering.categories },
  ];

  return (
    <>
      <PageHero
        title="Menus"
        lead="Italian favorites, build-your-own pasta and something sweet. See Toast for the full menu, current prices and today’s specials."
        image={{ src: "/images/creamy-pasta-oval.jpg", alt: "Creamy pasta served at Il Localetto Rossi" }}
        priority
      />

      <section className="section">
        <div className="container-rossi">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded border p-6" style={{ borderColor: "var(--color-rule)", background: "var(--color-parchment)" }}>
            <p className="t-body max-w-[46ch]" style={{ color: "var(--color-soft)" }}>
              Prices update on Toast — the live menu, current specials and pickup ordering all live there.
            </p>
            <ButtonLink href={BUSINESS.ordering.url} look="primary" external>View full menu &amp; order on Toast</ButtonLink>
          </div>

          <div className="mt-12">
            <MenuTabs groups={groups} />
          </div>

          <p className="t-small mt-12 max-w-[60ch]" style={{ color: "var(--color-soft)" }}>
            Have an allergy or a dietary need? Please tell us when you order or call {" "}
            <a href={BUSINESS.phoneHref} style={{ textDecoration: "underline" }}>{BUSINESS.phone}</a> — we’ll help you find something. Prices and availability are confirmed on Toast.
          </p>
        </div>
      </section>
    </>
  );
}
