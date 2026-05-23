import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/site/OfferPage";
import { faqScript, serviceScript } from "@/lib/schema";
import hero from "@/assets/rosa/wesele-rosa-sala-gorna-stoly.jpg";

export const Route = createFileRoute("/wesele")({
  component: WeselePage,
  head: () => ({
    meta: [
      { title: "Wesele Warszawa Białołęka — Sala weselna Restauracja Rosa" },
      {
        name: "description",
        content:
          "Sala weselna na Białołęce: 5 pakietów od 110 zł/os. Pełna obsługa, dwie sale, dekoracje i autorskie menu. Sprawdź wolne terminy.",
      },
      { property: "og:title", content: "Wesele w Restauracji Rosa — Warszawa, Białołęka" },
      {
        property: "og:description",
        content:
          "Kameralne i większe wesela do ok. 120 osób. 5 wariantów menu, dwie sale, dekoracje, opieka koordynatora.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/wesele" },
      { property: "og:image", content: "/og.jpg" },
    ],
    links: [{ rel: "canonical", href: "/wesele" }],
    scripts: [
      faqScript([
        { question: "Ile osób pomieści sala weselna Restauracji Rosa?", answer: "Do około 120 osób w dwóch salach (dolna i górna)." },
        { question: "Ile kosztuje wesele w Restauracji Rosa na Białołęce?", answer: "Pakiety od 110 zł do 276 zł za osobę. Cena zależy od wariantu menu i czasu trwania przyjęcia." },
        { question: "Czy Restauracja Rosa ma parking dla gości weselnych?", answer: "Tak, dysponujemy własnym parkingiem i dogodnym dojazdem z centrum Warszawy." },
        { question: "Czy można zorganizować wesele z własnym alkoholem?", answer: "Tak, oferujemy opcję korkowego: 15 zł/os. lub 25 zł za butelkę własnego alkoholu." },
      ]),
      serviceScript("Wesele", "110–276", "/wesele"),
    ],
  }),
});

function WeselePage() {
  return (
    <OfferPage
      eyebrow="Wesela · Warszawa Białołęka"
      title="Wesele w Restauracji Rosa"
      lead="Wasz dzień, nasze doświadczenie. Tworzymy wesela z duszą — bez sztywnej etykiety, za to z pysznym jedzeniem i ciepłą atmosferą."
      heroImage={hero}
      intro={[
        "Od lat organizujemy wesela dla par, które szukają sprawdzonego miejsca blisko Warszawy — z parkingiem, dwiema salami i kuchnią, do której goście wracają jeszcze długo po przyjęciu.",
        "Pomagamy ułożyć agendę dnia, dobrać menu i dekoracje, podpowiadamy zaufanych dostawców (fotograf, DJ, florystka). Wasze zadanie: cieszyć się chwilą.",
      ]}
      highlights={[
        "Dwie sale (dolna i górna) — do ok. 120 osób",
        "Pełna obsługa kelnerska i koordynator dnia",
        "Własny parking i dogodny dojazd z Warszawy",
        "Menu modyfikowane: wege, bezglutenowe, dziecięce",
        "Możliwość organizacji ceremonii plenerowej",
        "Tort, candy bar, ścianka kwiatowa — na życzenie",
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
          items: ["Rosół z domowym makaronem", "Żurek staropolski z kiełbasą i jajkiem", "Krem z pomidorów z bazylią", "Flaki wołowe", "Krem z dyni"],
        },
        {
          title: "Dania główne",
          items: [
            "Pierś z kurczaka faszerowana szpinakiem",
            "Noga z kaczki z jabłkami i żurawiną",
            "Polędwiczki wieprzowe w sosie grzybowym",
            "Roladki ze schabu z suszonymi pomidorami",
            "Kotlet de volaille",
          ],
        },
        {
          title: "Przekąski",
          items: [
            "Carpaccio wołowe na rukoli z oliwą truflową",
            "Półmiski mięs pieczonych i wędlin",
            "Różyczki łososia z musem serowo-chrzanowym",
            "Tatar wołowy serwowany podczas przyjęcia",
            "Deska serów z winogronami i orzechami",
          ],
        },
        {
          title: "Sałatki",
          items: ["Cezar", "Grecka z fetą", "Biesiadna z jajkiem i szynką", "Z rukoli z suszonymi pomidorami i bekonem", "Jarzynowa"],
        },
        {
          title: "Desery",
          items: ["Panna cotta z sosem malinowym", "Tiramisu w pucharku", "Szarlotka na ciepło z lodami", "Ciasta domowe mix", "Owoce filetowane"],
        },
        {
          title: "Napoje",
          items: ["Soki owocowe, napoje gazowane, woda w dzbankach", "Kawa, herbata Lipton", "Wino, prosecco, wódka — do dokupienia"],
        },
      ]}
      notes={[
        "Za dzieci 3–10 lat płatne jest 50%.",
        "Do rachunku doliczany jest serwis 10%.",
        "Korkowe za własny alkohol: 15 zł/os. lub 25 zł/butelkę.",
        "Tort: 120 zł/kg; wniesienie własnego — 60 zł.",
        "Białe pokrowce na krzesła — 5 zł/szt.",
      ]}
      ctaLabel="Sprawdź wolny termin"
      eventType="Wesele"
    />
  );
}
