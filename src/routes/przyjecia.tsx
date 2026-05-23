import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/IMG_2261.jpg";

export const Route = createFileRoute("/przyjecia")({
  component: PrzyjeciaPage,
  head: () => ({
    meta: [
      { title: "Przyjęcia okolicznościowe Warszawa Białołęka — Restauracja Rosa" },
      {
        name: "description",
        content:
          "Sala na urodziny, jubileusze, 18-stki, spotkania rodzinne i firmowe. Pięć wariantów menu od 110 zł/os. Sprawdź wolne terminy.",
      },
      { property: "og:title", content: "Przyjęcia okolicznościowe — Restauracja Rosa" },
      {
        property: "og:description",
        content: "Urodziny, jubileusze, eventy firmowe — pełna obsługa, dwie sale, własny parking.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/przyjecia" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/przyjecia" }],
    scripts: [
      faqScript([
        { question: "Jakie przyjęcia okolicznościowe organizuje Restauracja Rosa?", answer: "Urodziny, jubileusze, 18-stki, imieniny, spotkania rodzinne oraz eventy i integracje firmowe." },
        { question: "Ile kosztuje przyjęcie okolicznościowe w Restauracji Rosa?", answer: "Pięć wariantów menu od 110 zł do 276 zł za osobę. Dopasowujemy pakiet do rodzaju imprezy i liczby gości." },
        { question: "Czy sala na Białołęce ma parking?", answer: "Tak, własny parking i dogodny dojazd z centrum Warszawy." },
        { question: "Ile osób pomieści sala na przyjęcie okolicznościowe?", answer: "Dwie sale do wyboru — dolna kameralna i górna większa, razem do około 120 osób." },
      ]),
      serviceScript("Przyjęcia okolicznościowe", "110–276", "/przyjecia"),
    ],
  }),
});

function PrzyjeciaPage() {
  return (
    <OfferPage
      eyebrow="Przyjęcia · Warszawa Białołęka"
      title="Przyjęcia okolicznościowe"
      lead="Urodziny, jubileusze, 18-stki, imieniny, spotkania firmowe. Każdą uroczystość organizujemy pod klucz — od dekoracji po wymarzone menu."
      heroImage={hero}
      intro={[
        "W Restauracji Rosa goszczą okrągłe rocznice, 18-stki, urodziny, jubileusze ślubów, spotkania świąteczne i integracje firmowe. Mamy dwie sale: dolną — kameralną i górną — większą, dobrze sprawdzającą się przy imprezach do ok. 120 osób.",
        "Dobierzemy menu i czas trwania przyjęcia do okazji, podpowiemy układ sali i pomożemy z dekoracjami.",
      ]}
      highlights={[
        "Dwie sale do wyboru — kameralna i większa",
        "Pięć wariantów menu od 110 do 276 zł/os.",
        "Pełna obsługa kelnerska",
        "Możliwość organizacji eventów firmowych z prezentacjami",
        "Własny parking, dogodny dojazd z Warszawy",
      ]}
      packages={[
        {
          name: "Wariant I",
          price: "110 zł",
          duration: "3–4 godziny",
          includes: ["Zupa", "II danie", "Deser lub ciasto", "Kawa, herbata, woda", "Soki — 0,5 l/os."],
        },
        {
          name: "Wariant II",
          price: "165 zł",
          duration: "4–5 godzin",
          includes: ["Zupa + II danie", "2 przekąski + sałatka", "Ciasta domowe", "Napoje bez limitu"],
        },
        {
          name: "Wariant III",
          price: "208 zł",
          duration: "4–5 godzin",
          highlight: true,
          includes: ["Zupa + II danie", "3 przekąski + 2 sałatki", "Deser, marynaty, pieczywo", "Napoje bez limitu"],
        },
        {
          name: "Wariant IV",
          price: "246 zł",
          duration: "5–6 godzin",
          includes: ["Zupa + 2 dania główne", "5 przekąsek + 2 sałatki", "Deser, owoce, ciasta", "Napoje bez limitu"],
        },
        {
          name: "Wariant V",
          price: "276 zł",
          duration: "6–7 godzin",
          includes: ["Pełne wesele/jubileusz", "6 przekąsek + 3 sałatki", "Desery, owoce, ciasta", "Pełen pakiet napojów"],
        },
      ]}
      notes={[
        "Za dzieci 3–10 lat płatne jest 50%.",
        "Do rachunku doliczany jest serwis 10%.",
        "Korkowe: 15 zł/os. lub 25 zł/butelkę.",
        "Białe pokrowce na krzesła: 5 zł/szt.",
      ]}
      ctaLabel="Zapytaj o termin"
      eventType="Przyjęcie okolicznościowe"
    />
  );
}
