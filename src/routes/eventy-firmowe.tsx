import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/new-stol-fiolet.jpg";

export const Route = createFileRoute("/eventy-firmowe")({
  component: EventyFirmowePage,
  head: () => ({
    meta: [
      { title: "Eventy firmowe Warszawa Białołęka — Restauracja Rosa" },
      {
        name: "description",
        content:
          "Sala na eventy firmowe, integracje, konferencje i kolacje świąteczne. Pięć wariantów menu od 110 zł/os. Sprawdź wolne terminy.",
      },
      { property: "og:title", content: "Eventy firmowe — Restauracja Rosa" },
      {
        property: "og:description",
        content: "Integracje, konferencje, spotkania biznesowe — pełna obsługa, dwie sale, własny parking.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/eventy-firmowe" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/eventy-firmowe" }],
    scripts: [
      faqScript([
        { question: "Jakie eventy firmowe organizuje Restauracja Rosa?", answer: "Integracje, konferencje, spotkania biznesowe, kolacje świąteczne i wigilie firmowe." },
        { question: "Ile kosztuje event firmowy w Restauracji Rosa?", answer: "Pięć wariantów menu od 110 zł do 276 zł za osobę. Dopasowujemy pakiet do charakteru spotkania i liczby gości." },
        { question: "Czy sala na Białołęce ma parking?", answer: "Tak, własny parking i dogodny dojazd z centrum Warszawy." },
        { question: "Ile osób pomieści sala na event firmowy?", answer: "Dwie sale do wyboru — dolna kameralna i górna większa, razem do około 120 osób." },
      ]),
      serviceScript("Eventy firmowe", "110–276", "/eventy-firmowe"),
    ],
  }),
});

function EventyFirmowePage() {
  return (
    <OfferPage
      eyebrow="Eventy firmowe · Warszawa Białołęka"
      title="Eventy firmowe"
      lead="Integracje, konferencje, kolacje świąteczne i spotkania biznesowe. Każde wydarzenie organizujemy pod klucz — od aranżacji sali po wymarzone menu."
      heroImage={hero}
      intro={[
        "— Integracje, konferencje, spotkania biznesowe: dwie sale, menu pod klucz i pełna obsługa.",
      ]}
      highlights={[
        "Dwie sale do wyboru — kameralna i większa",
        "Pięć wariantów menu od 110 do 276 zł/os.",
        "Pełna obsługa kelnerska",
        "Menu modyfikowane: wege, bezglutenowe, dietetyczne",
        "Własny parking, dogodny dojazd z Warszawy",
      ]}
      packages={[
        {
          name: "Wariant I",
          price: "110 zł",
          duration: "Przyjęcie 3–4 godziny",
          includes: ["Zupa do wyboru", "II danie do wyboru", "Deser lub ciasto", "Kawa, herbata, woda bez limitu", "Soki — 0,5 l/os."],
        },
        {
          name: "Wariant II",
          price: "208 zł",
          duration: "Przyjęcie 4–5 godzin",
          includes: ["Zupa + II danie", "3 przekąski do wyboru", "2 sałatki", "Pieczywo, masło, marynaty", "Deser, napoje bez limitu"],
        },
        {
          name: "Wariant III",
          price: "228 zł",
          duration: "Przyjęcie 5–6 godzin",
          highlight: true,
          includes: [
            "Zupa + II danie + dodatkowa zupa",
            "4 przekąski + 2 sałatki",
            "Deser i owoce filetowane",
            "Napoje bez limitu",
          ],
        },
        {
          name: "Wariant IV",
          price: "246 zł",
          duration: "Przyjęcie 5–6 godzin",
          includes: ["Zupa + 2 dania główne", "5 przekąsek + 2 sałatki", "Deser, owoce, ciasta", "Napoje bez limitu"],
        },
        {
          name: "Wariant V",
          price: "276 zł",
          duration: "Przyjęcie 6–7 godzin",
          includes: [
            "Zupa + 2 dania główne (dodatkowa zupa)",
            "6 przekąsek + 3 sałatki",
            "Deser, owoce, ciasta",
            "Napoje bez limitu (kawa, soki, woda, napoje)",
          ],
        },
      ]}
      notes={[
        "Za dzieci 3–10 lat płatne jest 50%.",
        "Do rachunku doliczany jest serwis 10%.",
        "Korkowe za własny alkohol: 15 zł/os. lub 25 zł/butelkę.",
        "Tort: 120 zł/kg; wniesienie własnego — 60 zł.",
        "Białe pokrowce na krzesła — 5 zł/szt.",
      ]}
      ctaLabel="Zapytaj o termin"
      eventType="Event firmowy"
    />
  );
}
