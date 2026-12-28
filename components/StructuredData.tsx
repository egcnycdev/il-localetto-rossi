import { BUSINESS, SITE_URL } from "@/lib/site";

export function RestaurantJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS.name,
    description: "Red walls, checkered cloths and generous Italian plates, across from UNM in Albuquerque.",
    servesCuisine: "Italian",
    priceRange: "$$",
    url: SITE_URL,
    telephone: "+15053555953",
    image: `${SITE_URL}/images/share.jpg`,
    hasMenu: `${SITE_URL}/menus`,
    acceptsReservations: "https://schema.org/True",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zip,
      addressCountry: "US",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "12:00", closes: "21:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Sunday"], opens: "11:00", closes: "21:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "11:00", closes: "22:00" },
    ],
    potentialAction: {
      "@type": "OrderAction",
      target: BUSINESS.ordering.url,
      deliveryMethod: "https://schema.org/OnSitePickup",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
