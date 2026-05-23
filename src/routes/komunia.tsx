import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/Rosa-Nakrycie-Komunia.jpg";

export const Route = createFileRoute("/komunia")({
  component: KomuniaPage,
  head: () => ({
    meta: [
      { title: "Komunia Warszawa Białołęka — Sala na komunię Restauracja Rosa" },
      {
        name: "description",
        content:
          "Przyjęcie komunijne na Białołęce: menu 230 zł/os., dekoracje, słodki stół i menu dla dzieci. Sprawdź wolne terminy w maju.",
      },
      { property: "og:title", content: "Komunia w Restauracji Rosa — Warszawa" },
      {
        property: "og:description",
        content:
          "Kameralne, eleganckie przyjęcie komunijne. Zupa, dwa dania, 4 przekąski, sałatki, desery i napoje — w komplecie.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/komunia" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/komunia" }],
    scripts: [
      faqScript([
        { question: "Ile kosztuje przyjęcie komunijne w Restauracji Rosa?", answer: "Kompletne menu komunijne w cenie 230 zł za osobę. W pakiecie zupa, dwa dania główne, przekąski, sałatki, desery i napoje bez limitu." },
        { question: "Czy Restauracja Rosa oferuje dekoracje na komunię?", answer: "Tak, dekoracja stołów w stylu komunijnym jest wliczona w cenę pakietu." },
        { question: "Czy jest menu dla dzieci na przyjęciu komunijnym?", answer: "Tak, oferujemy menu dla dzieci oraz opcje wegetariańskie i bezglutenowe." },
        { question: "Gdzie zorganizować komunię na Białołęce?", answer: "Restauracja Rosa przy ul. Modlińskiej 121 — sala bankietowa z wieloletnim doświadczeniem w organizacji komunii." },
      ]),
      serviceScript("Komunia", "230", "/komunia"),
    ],
  }),
});

function KomuniaPage() {
  return (
    <OfferPage
      eyebrow="Komunie · Warszawa Białołęka"
      title="Komunia w Restauracji Rosa"
      lead="Uroczyste, ale ciepłe i rodzinne. Zajmiemy się wszystkim — od dekoracji stołu po menu dla najmłodszych — żebyście mogli skupić się na dziecku."
      heroImage={hero}
      intro={[
        "Przyjęcia komunijne organizujemy od wielu lat. Wiemy, jak ważne są drobiazgi: aniołki na stole, świeże kwiaty, kącik dla dzieci i menu, które smakuje również najmłodszym gościom.",
        "Możemy zarezerwować jedną z dwóch sal, przygotować osobne stoliki dla dzieci i zadbać o tort komunijny — wystarczy jeden telefon.",
      ]}
      highlights={[
        "Dekoracja stołów w stylu komunijnym w cenie",
        "Menu dla dzieci i wegetariańskie",
        "Słodki stół, owoce, ciasta domowe",
        "Możliwość zamówienia tortu",
        "Parking i wygodny dojazd",
      ]}
      packages={[
        {
          name: "Menu komunijne",
          price: "230 zł",
          duration: "Pełne przyjęcie ~5 godzin",
          highlight: true,
          includes: [
            "Zupa (dwie do wyboru)",
            "Dwa dania główne (450 g/os.)",
            "4 przekąski do wyboru (250 g/os.)",
            "Dwie sałatki, pieczywo, marynaty",
            "Desery + owoce filetowane",
            "Kawa, herbata, soki, napoje, woda — bez limitu",
          ],
        },
      ]}
      menu={[
        {
          title: "Zupy",
          items: [
            "Esencjonalny rosół z domowym makaronem",
            "Żurek staropolski z kiełbaską i jajkiem",
            "Krem z pomidorów ze świeżą bazylią",
            "Krem z grzybów leśnych",
            "Krem z zielonego groszku",
          ],
        },
        {
          title: "Dania główne",
          items: [
            "Pierś z kurczaka faszerowana szpinakiem",
            "Pierś z indyka z mozzarellą w sosie pomidorowym",
            "Kieszonka ze schabu w sosie grzybowym",
            "Ćwiartka kaczki z jabłkami i żurawiną",
            "Filet z dorsza w panierce / w śmietanie",
          ],
        },
        {
          title: "Przekąski",
          items: [
            "Schab po warszawsku w galarecie",
            "Półmiski mięs pieczonych i wędlin",
            "Różyczki łososia z musem serowo-chrzanowym",
            "Tymbaliki z kurczaka",
            "Nuggetsy z sosami (hit u dzieci)",
          ],
        },
        {
          title: "Sałatki",
          items: ["Grecka z fetą", "Cezar", "Jarzynowa", "Nicejska z fasolką i jajkami przepiórczymi", "Z rukoli i bekonu"],
        },
        {
          title: "Desery",
          items: ["Ciasta domowe (sernik, szarlotka, makowiec)", "Panna cotta z gorącym sosem malinowym", "Tiramisu w pucharku", "Pucharek lodowy z owocami", "Owoce filetowane na platerach"],
        },
        {
          title: "Napoje",
          items: ["Soki, napoje gazowane, woda w dzbankach", "Kawa, herbata Lipton", "Wino i alkohol — do dokupienia"],
        },
      ]}
      notes={[
        "Za dzieci 3–10 lat płatne jest 50%.",
        "Do rachunku doliczany jest serwis 10%.",
        "Korkowe za własny alkohol: 15 zł/os. lub 25 zł/butelkę.",
        "Tort: 120 zł/kg; wniesienie własnego — 60 zł.",
      ]}
      ctaLabel="Rezerwuję komunię"
      eventType="Komunia"
    />
  );
}
