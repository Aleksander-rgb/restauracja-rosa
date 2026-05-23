import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/IMG_2010.jpg";

export const Route = createFileRoute("/catering")({
  component: CateringPage,
  head: () => ({
    meta: [
      { title: "Catering Warszawa Białołęka — Restauracja Rosa" },
      {
        name: "description",
        content:
          "Catering do domu, biura i na eventy. Półmiski, dania ciepłe, sałatki, ciasta. Dowóz po Warszawie. Sprawdź ofertę.",
      },
      { property: "og:title", content: "Catering Restauracja Rosa — Warszawa" },
      {
        property: "og:description",
        content: "Półmiski przekąsek, dania ciepłe, sałatki i ciasta. Catering biznesowy i prywatny.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/catering" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/catering" }],
    scripts: [
      faqScript([
        { question: "Czy Restauracja Rosa oferuje catering w Warszawie?", answer: "Tak, świadczymy catering prywatny i firmowy z dowozem na terenie Warszawy." },
        { question: "Jakie dania są w ofercie cateringowej?", answer: "Półmiski zimne, dania ciepłe, sałatki, ciasta domowe, lunch boxy oraz finger food na eventy." },
        { question: "Czy catering obejmuje obsługę kelnerską?", answer: "Tak, na życzenie zapewniamy pełną obsługę kelnerską oraz wynajem zastawy i sprzętu." },
        { question: "Jaki jest minimalny koszt zamówienia cateringowego?", answer: "Minimalna wartość zamówienia jest ustalana indywidualnie w zależności od zakresu i lokalizacji dowozu." },
      ]),
      serviceScript("Catering", "0", "/catering"),
    ],
  }),
});

function CateringPage() {
  return (
    <OfferPage
      eyebrow="Catering · Warszawa"
      title="Catering Restauracji Rosa"
      lead="Smaki Rosy w Twoim domu, biurze albo na evencie plenerowym. Półmiski, dania ciepłe, sałatki i desery — z dowozem na terenie Warszawy."
      heroImage={hero}
      intro={[
        "Catering robimy z tych samych produktów i przepisów co przyjęcia w restauracji. Dostarczamy gotowe półmiski, dania w bemarach lub pełną obsługę z kelnerami — w zależności od formuły wydarzenia.",
        "Obsługujemy urodziny w domu, spotkania firmowe, konferencje, kolacje świąteczne i lekkie eventy networkingowe.",
      ]}
      highlights={[
        "Catering prywatny i firmowy",
        "Dowóz po Warszawie",
        "Półmiski gotowe do podania",
        "Pełna obsługa kelnerska na życzenie",
        "Wynajem zastawy i sprzętu",
        "Menu wege, bezglutenowe, dietetyczne",
      ]}
      menu={[
        {
          title: "Zakąski zimne",
          items: [
            "Pomidory faszerowane musem z indyka / tuńczyka / twarożkiem",
            "Caprese — pomidory z mozzarellą na rukoli z oliwą",
            "Półmisek ryb wędzonych",
            "Łosoś w delikatnej galarecie",
            "Tymbaliki z kurczaka",
            "Carpaccio wołowe z parmezanem",
          ],
        },
        {
          title: "Półmiski mięsne i sery",
          items: [
            "Półmisek mięs pieczonych i wędlin wiejskich",
            "Schab po warszawsku w galarecie",
            "Roladki z kurczaka ze szpinakiem i fetą",
            "Deska serów z winogronami, orzechami i krakersami",
            "Półmisek antypasti",
          ],
        },
        {
          title: "Dania ciepłe",
          items: [
            "Pierś z kurczaka faszerowana szpinakiem",
            "Polędwiczki wieprzowe w sosie grzybowym",
            "Pieczeń z indyka z sosem żurawinowym",
            "Filet z dorsza w panierce",
            "Pierogi domowe (ruskie, z mięsem, z kapustą)",
          ],
        },
        {
          title: "Sałatki",
          items: ["Cezar", "Grecka", "Jarzynowa", "Z rukoli, suszonych pomidorów i bekonu", "Sałatka z tuńczyka"],
        },
        {
          title: "Słodkie",
          items: ["Ciasta domowe (sernik, szarlotka, makowiec)", "Mini deserki", "Owoce filetowane na platerach", "Tort na zamówienie"],
        },
        {
          title: "Dla firm",
          items: [
            "Lunch boxy dla pracowników",
            "Catering konferencyjny (przerwy kawowe, lunch)",
            "Kolacje świąteczne",
            "Finger food na eventy",
          ],
        },
      ]}
      notes={[
        "Wycena indywidualna na podstawie zamówienia i lokalizacji dowozu.",
        "Możliwy wynajem porcelany, sztućców, bemarów i mebli.",
        "Minimalna wartość zamówienia ustalana indywidualnie.",
      ]}
      ctaLabel="Wyceń catering"
      eventType="Catering"
    />
  );
}
