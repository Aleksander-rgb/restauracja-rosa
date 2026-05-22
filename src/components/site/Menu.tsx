import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const categories = [
  {
    title: "Przystawki",
    items: [
      { name: "Carpaccio z polędwicy wołowej", price: "39 zł", desc: "rukola, parmezan, oliwa truflowa" },
      { name: "Tatar wołowy", price: "42 zł", desc: "klasycznie podawany z dodatkami" },
      { name: "Bruschetta z pomidorami", price: "24 zł", desc: "bazylia, czosnek, oliwa z oliwek" },
    ],
  },
  {
    title: "Zupy",
    items: [
      { name: "Rosół domowy z makaronem", price: "18 zł", desc: "tradycyjny, na trzech mięsach" },
      { name: "Żurek staropolski", price: "22 zł", desc: "biała kiełbasa, jajko, w chlebie" },
      { name: "Krem z pomidorów", price: "19 zł", desc: "świeża bazylia, mascarpone" },
    ],
  },
  {
    title: "Dania główne",
    items: [
      { name: "Schabowy po polsku", price: "38 zł", desc: "ziemniaki, kapusta zasmażana" },
      { name: "Pierogi domowe", price: "32 zł", desc: "ruskie / z mięsem / z kapustą i grzybami" },
      { name: "Pierś z kaczki", price: "58 zł", desc: "sos żurawinowy, kluski śląskie" },
      { name: "Łosoś grillowany", price: "62 zł", desc: "warzywa sezonowe, sos cytrynowy" },
      { name: "Penne pollo", price: "36 zł", desc: "kurczak, śmietana, suszone pomidory" },
    ],
  },
  {
    title: "Menu imprezowe",
    items: [
      { name: "Menu weselne", price: "od 320 zł / os.", desc: "obiad zasadniczy, ciasta, owoce, napoje, alkohol" },
      { name: "Menu komunijne", price: "od 180 zł / os.", desc: "obiad, słodki stół, napoje, dekoracja stołu" },
      { name: "Menu chrzcinowe", price: "od 160 zł / os.", desc: "elastyczne pakiety dla najbliższych" },
      { name: "Menu firmowe", price: "od 140 zł / os.", desc: "lunche, kolacje, bufety, catering" },
    ],
  },
  {
    title: "Napoje",
    items: [
      { name: "Lemoniada domowa", price: "16 zł", desc: "cytrynowa / malinowa / miętowa" },
      { name: "Kawa świeżo mielona", price: "12 zł", desc: "espresso, americano, cappuccino, latte" },
      { name: "Soki świeżo wyciskane", price: "18 zł", desc: "pomarańcza / jabłko / marchew" },
    ],
  },
];

export function MenuSection() {
  return (
    <section id="menu" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="text-center">
          <span className="rose-divider mb-4" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Karta dań</p>
          <h2 className="mt-3 text-balance text-3xl sm:text-4xl md:text-5xl">
            Kuchnia polska z nutą Europy
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Wybrane pozycje z naszej karty. Pełne menu imprezowe przygotowujemy indywidualnie.
          </p>
        </div>

        <Accordion type="single" collapsible defaultValue="Dania główne" className="mt-12">
          {categories.map((cat) => (
            <AccordionItem
              key={cat.title}
              value={cat.title}
              className="border-b border-border last:border-0"
            >
              <AccordionTrigger className="py-5 text-left font-display text-xl md:text-2xl hover:no-underline hover:text-primary">
                {cat.title}
              </AccordionTrigger>
              <AccordionContent>
                <ul className="divide-y divide-border">
                  {cat.items.map((it) => (
                    <li key={it.name} className="grid grid-cols-[1fr_auto] gap-4 py-4">
                      <div>
                        <p className="font-semibold text-foreground">{it.name}</p>
                        <p className="text-sm text-muted-foreground">{it.desc}</p>
                      </div>
                      <span className="font-display text-lg text-primary whitespace-nowrap">
                        {it.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
