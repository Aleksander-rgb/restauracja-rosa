import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Anna i Marek",
    occasion: "Wesele · 120 gości",
    text: "Nasze wesele w Rosie było magiczne. Pyszne jedzenie, ciepła obsługa i piękna sala. Wszyscy goście do dziś wspominają ten dzień. Dziękujemy z całego serca!",
  },
  {
    name: "Magdalena K.",
    occasion: "Komunia córki",
    text: "Komunia naszej córki została zorganizowana po prostu perfekcyjnie. Dekoracje, słodki stół i obsługa — wszystko dopięte na ostatni guzik. Polecam każdej rodzinie!",
  },
  {
    name: "Piotr S.",
    occasion: "Jubileusz 50-lecia",
    text: "Świętowaliśmy 50. rocznicę ślubu rodziców. Atmosfera była naprawdę rodzinna, a kuchnia tradycyjna i pyszna. Personel zadbał o każdy szczegół.",
  },
  {
    name: "Firma Krajewski Sp. z o.o.",
    occasion: "Spotkanie firmowe",
    text: "Organizowaliśmy w Rosie wigilię firmową dla 60 osób. Wszystko sprawne, profesjonalne, smaczne. Wracamy co roku.",
  },
  {
    name: "Katarzyna W.",
    occasion: "Wesele · 80 gości",
    text: "Profesjonalna obsługa, pyszne jedzenie i piękny wystrój sali. Pani Iwona zadbała o każdy detal — czuliśmy się jak w domu. Goście do dziś pytają, gdzie tak smacznie karmili!",
  },
  {
    name: "Tomasz i Ewa",
    occasion: "Chrzciny syna",
    text: "Kameralna, ciepła atmosfera i przepyszne dania. Wszystko dograne perfekcyjnie, a cena bardzo uczciwa. Z czystym sumieniem polecamy Rosę każdemu.",
  },
  {
    name: "Joanna M.",
    occasion: "50. urodziny",
    text: "Świętowałam u Rosy okrągłe urodziny i było cudownie. Sala elegancka, obsługa uważna, a kuchnia — palce lizać. Wracam na kolejne okazje!",
  },
  {
    name: "Robert K.",
    occasion: "Stypa",
    text: "W trudnym czasie znaleźliśmy w Rosie zrozumienie i pełne wsparcie. Wszystko zostało zorganizowane dyskretnie i z wielkim taktem. Bardzo dziękujemy.",
  },
  {
    name: "Aleksandra P.",
    occasion: "Komunia syna",
    text: "Pyszne jedzenie, miła obsługa i piękna sala w rozsądnej cenie. Dzieci były zachwycone słodkim stołem, a dorośli kuchnią. Polecamy z całego serca!",
  },
  {
    name: "Michał D.",
    occasion: "18. urodziny córki",
    text: "Wszystko na najwyższym poziomie — od pierwszego kontaktu, przez menu, aż po obsługę w trakcie imprezy. Córka i jej znajomi byli zachwyceni.",
  },
];


export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % reviews.length);
  const prev = () => setI((p) => (p - 1 + reviews.length) % reviews.length);

  return (
    <section id="opinie" className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--rose-soft)]">
            Opinie naszych gości
          </p>
          <h2 className="mt-3 text-balance text-3xl text-primary-foreground sm:text-4xl md:text-5xl">
            Tysiące szczęśliwych wspomnień
          </h2>
        </div>

        <div className="relative mt-12 min-h-[260px]">
          <Quote className="absolute -top-4 left-1/2 h-12 w-12 -translate-x-1/2 text-[color:var(--rose-soft)] opacity-40" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="mb-4 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                ))}
              </div>
              <p className="font-display text-xl italic leading-relaxed md:text-2xl lg:text-3xl">
                „{reviews[i].text}"
              </p>
              <footer className="mt-6 text-sm">
                <span className="font-semibold">{reviews[i].name}</span>
                <span className="mx-2 opacity-60">·</span>
                <span className="opacity-80">{reviews[i].occasion}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="rounded-full border border-white/30 p-2 hover:bg-white/10"
            aria-label="Poprzednia opinia"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                className={`h-1.5 rounded-full transition-all ${
                  k === i ? "w-8 bg-white" : "w-1.5 bg-white/40"
                }`}
                aria-label={`Opinia ${k + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="rounded-full border border-white/30 p-2 hover:bg-white/10"
            aria-label="Następna opinia"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
