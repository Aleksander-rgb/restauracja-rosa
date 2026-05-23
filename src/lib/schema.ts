export type FAQItem = { question: string; answer: string };

export function localBusinessScript() {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["Restaurant", "EventVenue"],
      name: "Restauracja Rosa",
      image: "/og.jpg",
      telephone: "+48 501 384 504",
      email: "kontakt@restauracjarosa.waw.pl",
      url: "/",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ul. Modlińska 121",
        addressLocality: "Warszawa",
        postalCode: "03-186",
        addressRegion: "mazowieckie",
        addressCountry: "PL",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "52.317",
        longitude: "21.015",
      },
      servesCuisine: ["Polska", "Europa"],
      priceRange: "$$",
      openingHours: ["Mo-Th 11:00-22:00", "Fr-Sa 11:00-23:00", "Su 12:00-21:00"],
      areaServed: {
        "@type": "City",
        name: "Warszawa",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Przyjęcia okolicznościowe",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wesele" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Komunia" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Chrzciny" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Przyjęcia okolicznościowe" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Catering" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Stypa / Konsolacja" } },
        ],
      },
    }),
  };
}

export function faqScript(faqs: FAQItem[]) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    }),
  };
}

export function serviceScript(eventType: string, priceRange: string, url: string) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: eventType,
      url,
      provider: {
        "@type": ["Restaurant", "EventVenue"],
        name: "Restauracja Rosa",
        telephone: "+48 501 384 504",
        address: {
          "@type": "PostalAddress",
          streetAddress: "ul. Modlińska 121",
          addressLocality: "Warszawa",
          postalCode: "03-186",
          addressCountry: "PL",
        },
      },
      areaServed: {
        "@type": "City",
        name: "Warszawa",
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "PLN",
        lowPrice: priceRange.split("–")[0]?.replace(/\D/g, ""),
        highPrice: priceRange.split("–")[1]?.replace(/\D/g, ""),
      },
    }),
  };
}
