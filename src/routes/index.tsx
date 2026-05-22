import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Offers } from "@/components/site/Offers";
import { Gallery } from "@/components/site/Gallery";
import { MenuSection } from "@/components/site/Menu";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCTA } from "@/components/site/StickyMobileCTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Restauracja Rosa Warszawa Białołęka — Sala na wesela, komunie, chrzciny" },
      {
        name: "description",
        content:
          "Rodzinna restauracja i sala bankietowa na Białołęce. Organizujemy wesela, komunie, chrzciny, jubileusze, stypy i eventy firmowe. Catering Warszawa. Zadzwoń: 501 384 504.",
      },
      { property: "og:title", content: "Restauracja Rosa — Sala na przyjęcia, Warszawa Białołęka" },
      {
        property: "og:description",
        content:
          "Idealne miejsce na rodzinne przyjęcia — wesela, komunie, chrzciny, jubileusze i eventy firmowe. ul. Modlińska 121, Warszawa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Restauracja Rosa",
          image: "/og.jpg",
          telephone: "+48501384504",
          servesCuisine: ["Polish", "European"],
          priceRange: "$$",
          address: {
            "@type": "PostalAddress",
            streetAddress: "ul. Modlińska 121",
            addressLocality: "Warszawa",
            postalCode: "03-186",
            addressRegion: "Białołęka",
            addressCountry: "PL",
          },
          areaServed: "Warszawa, Białołęka",
          openingHours: ["Mo-Th 11:00-22:00", "Fr-Sa 11:00-23:00", "Su 12:00-21:00"],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap"
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Offers />
        <Gallery />
        <MenuSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
