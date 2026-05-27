import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/slodki-stol.jpg";

export const Route = createFileRoute("/chrzciny")({
  component: ChrzcinyPage,
  head: () => ({
    meta: [
      { title: "Chrzciny Warszawa Białołęka — Restauracja Rosa" },
      {
        name: "description",
        content:
          "Kameralne przyjęcie chrzcinowe na Białołęce. 5 wariantów menu od 110 zł/os., dekoracje, kącik dla dzieci. Sprawdź dostępne terminy.",
      },
      { property: "og:title", content: "Chrzciny w Restauracji Rosa" },
      {
        property: "og:description",
        content: "Ciepłe, rodzinne przyjęcie chrzcinowe — bez stresu, z pełną obsługą i smacznym menu.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/chrzciny" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/chrzciny" }],
    scripts: [
      faqScript([
        { question: "Ile kosztują chrzciny w Restauracji Rosa?", answer: "Pakiety od 110 zł do 276 zł za osobę. Cena zależy od wariantu menu i czasu trwania przyjęcia." },
        { question: "Czy można zorganizować chrzciny dla małej grupy?", answer: "Tak, oferujemy kameralne przyjęcia nawet dla kilkunastu osób, jak i większe spotkania." },
        { question: "Czy jest parking przy Restauracji Rosa na chrzciny?", answer: "Tak, dysponujemy własnym parkingiem i wygodnym dojazdem z Warszawy." },
        { question: "Czy Restauracja Rosa oferuje tort na chrzciny?", answer: "Tak, przygotowujemy tort na zamówienie (120 zł/kg) lub można wnieść własny za dopłatą 60 zł." },
      ]),
      serviceScript("Chrzciny", "110–276", "/chrzciny"),
    ],
  }),
});

function ChrzcinyPage() {
  return (
    <OfferPage
      eyebrow="Chrzciny · Warszawa Białołęka"
      title="Chrzciny w Restauracji Rosa"
      lead="Pierwsza uroczystość Maluszka zasługuje na spokojne, kameralne miejsce. Zadbamy o stół, ciasta i napoje — Wy o najważniejszych gości."
      heroImage={hero}
      intro={[
        "— Chrzciny od kilkunastu do 80 osób: pastelowe dekoracje, tort i menu dopasowane do rodziny.",
      ]}
      highlights={[
        "Pięć wariantów menu — od kameralnego po obfite",
        "Dekoracja stołu i kwiaty",
        "Tort chrzcinowy na zamówienie",
        "Menu dla dzieci i opcje wege",
        "Parking i wygodny dojazd",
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
      menu={[
        {
          title: "Zupy",
          items: ["Rosół z makaronem", "Żurek staropolski", "Krem z pomidorów z bazylią", "Krem z dyni"],
        },
        {
          title: "Dania główne",
          items: [
            "Pierś z kurczaka faszerowana szpinakiem",
            "Roladki ze schabu w sosie grzybowym",
            "Pieczeń z indyka z żurawiną",
            "Filet z dorsza w śmietanie",
          ],
        },
        {
          title: "Przekąski i sałatki",
          items: ["Półmiski mięs pieczonych i wędlin", "Łosoś w galarecie", "Sałatka grecka", "Sałatka jarzynowa", "Pieczywo, masło, marynaty"],
        },
        {
          title: "Desery",
          items: ["Ciasta domowe mix", "Panna cotta", "Owoce filetowane", "Tort chrzcinowy (na zamówienie)"],
        },
      ]}
      notes={[
        "Za dzieci 3–10 lat płatne jest 50%.",
        "Do rachunku doliczany jest serwis 10%.",
        "Korkowe: 15 zł/os. lub 25 zł/butelkę.",
        "Tort: 120 zł/kg; wniesienie własnego — 60 zł.",
      ]}
      ctaLabel="Zapytaj o termin"
      eventType="Chrzciny"
    />
  );
}
