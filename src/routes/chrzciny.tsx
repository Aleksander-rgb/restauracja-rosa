import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/Aniol-Komunia.jpg";

export const Route = createFileRoute("/chrzciny")({
  component: ChrzcinyPage,
  head: () => ({
    meta: [
      { title: "Chrzciny Warszawa Białołęka — Restauracja Rosa" },
      {
        name: "description",
        content:
          "Kameralne przyjęcie chrzcinowe na Białołęce. Trzy warianty menu od 110 zł/os., dekoracje, kącik dla dzieci. Sprawdź dostępne terminy.",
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
        { question: "Ile kosztują chrzciny w Restauracji Rosa?", answer: "Od 110 zł do 208 zł za osobę w zależności od wybranego pakietu menu." },
        { question: "Czy można zorganizować chrzciny dla małej grupy?", answer: "Tak, oferujemy kameralne przyjęcia nawet dla kilkunastu osób, jak i większe spotkania do 80 gości." },
        { question: "Czy jest parking przy Restauracji Rosa na chrzciny?", answer: "Tak, dysponujemy własnym parkingiem i wygodnym dojazdem z Warszawy." },
        { question: "Czy Restauracja Rosa oferuje tort na chrzciny?", answer: "Tak, przygotowujemy tort na zamówienie (120 zł/kg) lub można wnieść własny za dopłatą 60 zł." },
      ]),
      serviceScript("Chrzciny", "110–208", "/chrzciny"),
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
        "Przyjęcia chrzcinowe organizujemy zarówno dla najbliższej rodziny (kilkanaście osób), jak i większych spotkań do 80 gości. Możemy wydzielić salę, ustawić stół rodzinny lub osobne stoliki.",
        "Pomagamy dobrać dekoracje w pastelowych kolorach, zarezerwować tort i przygotować menu, które posmakuje też dzieciom.",
      ]}
      highlights={[
        "Trzy warianty menu — od kameralnego po obfite",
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
          includes: ["Zupa do wyboru", "II danie do wyboru", "Deser lub ciasto", "Kawa, herbata, woda — bez limitu", "Soki — 0,5 l/os."],
        },
        {
          name: "Wariant II",
          price: "165 zł",
          duration: "Przyjęcie 4–5 godzin",
          highlight: true,
          includes: ["Zupa + II danie", "2 przekąski + sałatka", "Pieczywo, marynaty", "Ciasta domowe", "Napoje bez limitu"],
        },
        {
          name: "Wariant III",
          price: "208 zł",
          duration: "Przyjęcie 5–6 godzin",
          includes: ["Zupa + II danie", "3 przekąski + 2 sałatki", "Deser i owoce filetowane", "Pełen pakiet napojów"],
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
      ctaLabel="Rezerwuję chrzciny"
      eventType="Chrzciny"
    />
  );
}
