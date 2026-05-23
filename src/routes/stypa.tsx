import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/DSC01388.jpg";

export const Route = createFileRoute("/stypa")({
  component: StypaPage,
  head: () => ({
    meta: [
      { title: "Stypa / konsolacja Warszawa Białołęka — Restauracja Rosa" },
      {
        name: "description",
        content:
          "Spokojne, godne miejsce na konsolację. Menu od 85 zł/os., dyskretna obsługa, możliwość organizacji w krótkim czasie.",
      },
      { property: "og:title", content: "Stypa / konsolacja — Restauracja Rosa" },
      {
        property: "og:description",
        content: "Dyskretna, pełna szacunku oprawa rodzinnego pożegnania. Pomożemy zorganizować wszystko w 1–2 dni.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/stypa" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/stypa" }],
    scripts: [
      faqScript([
        { question: "Czy można zorganizować stypę w krótkim czasie?", answer: "Tak, jesteśmy w stanie przygotować konsolację zwykle w ciągu 1–2 dni od kontaktu." },
        { question: "Ile kosztuje konsolacja w Restauracji Rosa?", answer: "Pakiet konsolacyjny w cenie 85 zł za osobę. Zupa, danie główne, przekąski, ciasto i napoje wliczone." },
        { question: "Czy jest osobna sala na stypę?", answer: "Tak, dysponujemy oddzielną, spokojną salą z dyskretną obsługą kelnerską." },
        { question: "Czy Restauracja Rosa pomaga w organizacji stypy?", answer: "Tak, pomagamy z liczbą gości, układem stołu, menu oraz w razie potrzeby z transportem gości." },
      ]),
      serviceScript("Stypa / Konsolacja", "85", "/stypa"),
    ],
  }),
});

function StypaPage() {
  return (
    <OfferPage
      eyebrow="Stypa · konsolacja"
      title="Stypa w Restauracji Rosa"
      lead="Wiemy, że to trudny czas. Zajmiemy się organizacją w ciszy i skupieniu, żebyście mogli być razem z rodziną."
      heroImage={hero}
      intro={[
        "Konsolacje organizujemy z pełnym wyczuciem — bez nachalności, w spokojnej oprawie. Dysponujemy oddzielną salą, dyskretną obsługą i prostym, tradycyjnym menu.",
        "Możemy przygotować przyjęcie w krótkim terminie (zwykle 1–2 dni), pomagamy z liczbą gości i ułożeniem stołu.",
      ]}
      highlights={[
        "Możliwość organizacji w 1–2 dni",
        "Oddzielna, spokojna sala",
        "Dyskretna obsługa kelnerska",
        "Tradycyjne polskie menu",
        "Parking i dogodny dojazd",
      ]}
      packages={[
        {
          name: "Menu konsolacyjne",
          price: "85 zł",
          duration: "Spotkanie ~2–3 godziny",
          highlight: true,
          includes: [
            "Zupa (dwie do wyboru — pół na pół)",
            "Danie główne z dodatkami",
            "Półmiski wędlin i sery",
            "Sałatka, pieczywo, marynaty",
            "Ciasto domowe",
            "Kawa, herbata, woda, soki",
          ],
        },
      ]}
      menu={[
        {
          title: "Zupy",
          items: [
            "Rosół z makaronem",
            "Żurek staropolski z kiełbasą i jajkiem",
            "Flaki wołowe",
            "Węgierska zupa gulaszowa",
          ],
        },
        {
          title: "Dania główne",
          items: [
            "Schab pieczony w sosie własnym",
            "Pieczeń z indyka z żurawiną",
            "Pierś z kurczaka w sosie grzybowym",
            "Ziemniaki, kasza, surówki",
          ],
        },
        {
          title: "Przekąski i ciasta",
          items: ["Półmiski wędlin", "Sery z dodatkami", "Sałatka jarzynowa", "Sernik, szarlotka, makowiec"],
        },
      ]}
      notes={[
        "Cena obejmuje obsługę i dekorację stołu.",
        "Można doliczyć dodatkową zupę, więcej ciast lub napoje.",
        "W razie potrzeby pomożemy z organizacją transportu gości.",
      ]}
      ctaLabel="Zadzwoń — pomożemy"
      eventType="Stypa / Konsolacja"
    />
  );
}
