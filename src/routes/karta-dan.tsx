import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import hero from "@/assets/rosa/IMG_2003.jpg";

export const Route = createFileRoute("/karta-dan")({
  component: KartaDanPage,
  head: () => ({
    meta: [
      { title: "Karta dań — Restauracja Rosa Warszawa Białołęka" },
      {
        name: "description",
        content:
          "Codzienna karta dań Restauracji Rosa na Białołęce: zupy, dania główne, makarony, pierogi i lunch dnia. Domowa kuchnia w sercu Modlińskiej.",
      },
      { property: "og:title", content: "Karta dań — Restauracja Rosa" },
      {
        property: "og:description",
        content: "Domowe zupy, klasyczne drugie dania, makarony i lunch dnia w Restauracji Rosa.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/karta-dan" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/karta-dan" }],
  }),
});

function KartaDanPage() {
  return (
    <OfferPage
      eyebrow="Karta dań · Warszawa Białołęka"
      title="Karta dań Restauracji Rosa"
      lead="Domowa kuchnia bez udawania — klasyki, których szukacie, i kilka pozycji, które robimy tu po swojemu."
      heroImage={hero}
      intro={[
        "Gotujemy ze świeżych składników, codziennie, dla gości z Białołęki i okolic. Karta jest celowo krótka — dzięki temu każde danie wychodzi tak, jak powinno.",
        "Od poniedziałku do piątku przygotowujemy także lunch dnia w atrakcyjnej cenie (zupa + drugie danie). Aktualne menu lunchowe publikujemy na Facebooku.",
      ]}
      highlights={[
        "Lunch dnia: pon–pt (aktualne menu na Facebooku)",
        "Możliwość zamówienia na wynos",
        "Dania dla dzieci na życzenie",
        "Opcje wegetariańskie",
      ]}
      menu={[
        {
          title: "Zupy",
          items: [
            "Rosół z makaronem",
            "Flaczki wołowe podawane z pieczywem",
            "Pomidorowa z makaronem",
            "Krem z pomidorów z bazylią i grzankami",
          ],
        },
        {
          title: "Dania główne",
          items: [
            "Kotlet schabowy, ziemniaki z koperkiem, bukiet surówek",
            "Schab z grilla, placki ziemniaczane, sos grzybowy, surówka z buraka i ogórka",
            "Polędwiczki wieprzowe w sosie kurkowym, kluski śląskie, buraczki zasmażane",
            "De volaille, ziemniaki opiekane, bukiet surówek",
            "Pierś z kurczaka z grilla, ziemniaki z koperkiem, warzywa na parze",
            "Ćwiartka kaczki z jabłkiem i żurawiną, ziemniaki opiekane, bukiet surówek",
          ],
        },
        {
          title: "Dodatki",
          items: [
            "Ziemniaki z koperkiem",
            "Ziemniaki opiekane",
            "Frytki",
            "Kluski śląskie",
            "Kopytka opiekane",
            "Bukiet surówek",
            "Warzywa na parze",
            "Buraczki zasmażane",
          ],
        },
        {
          title: "Makarony",
          items: [
            "Penne z kurczakiem i suszonymi pomidorami",
            "Farfalle z warzywami w sosie serowym",
          ],
        },
        {
          title: "Pierogi i sałatki",
          items: [
            "Pierogi z mięsem",
            "Pierogi ruskie",
            "Sałatka grecka",
            "Sałatka z kurczakiem i suszonymi pomidorami",
          ],
        },
        {
          title: "Lunch dnia",
          items: [
            "Zupa dnia + drugie danie",
            "Codziennie inne menu (pon–pt)",
            "Aktualne pozycje publikujemy na Facebooku",
          ],
        },
      ]}
      notes={[
        "Karta dań ma charakter informacyjny — pełna lista pozycji i ceny dostępne na miejscu.",
        "Dania na wynos pakujemy w ekologiczne opakowania.",
        "Rezerwacja stolika telefonicznie: 501 384 504.",
      ]}
      ctaLabel="Zarezerwuj stolik"
    />
  );
}
