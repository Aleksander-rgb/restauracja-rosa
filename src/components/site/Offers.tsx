import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import wesela from "@/assets/rosa/new-stol-roza.jpg";
import komunia from "@/assets/rosa/Rosa-Nakrycie-Komunia.jpg";
import chrzciny from "@/assets/rosa/slodki-stol.jpg";
import jubileusze from "@/assets/rosa/new-sala-fioletowa.jpg";
import firmowe from "@/assets/rosa/new-stol-fiolet.jpg";
import catering from "@/assets/rosa/krewetki-czosnek.jpg";
import stypy from "@/assets/rosa/stypa-konsolacja.jpg";

const offers = [
  {
    title: "Wesela",
    desc: "Wyjątkowy dzień w eleganckiej oprawie. Dwie sale, dekoracje, indywidualne menu i pełna obsługa.",
    img: wesela,
    to: "/wesele" as const,
    featured: true,
  },
  {
    title: "Komunie",
    desc: "Uroczyste przyjęcie komunijne dla najbliższych — kwiaty, słodki stół i pyszne menu dla dzieci.",
    img: komunia,
    to: "/komunia" as const,
  },
  {
    title: "Chrzciny",
    desc: "Ciepła, rodzinna atmosfera na pierwszą uroczystość Maluszka.",
    img: chrzciny,
    to: "/chrzciny" as const,
  },
  {
    title: "Jubileusze",
    desc: "Okrągłe rocznice, urodziny i jubileusze — celebrujemy razem z Państwem.",
    img: jubileusze,
    to: "/przyjecia" as const,
  },
  {
    title: "Eventy firmowe",
    desc: "Spotkania integracyjne, konferencje, kolacje świąteczne i spotkania biznesowe.",
    img: firmowe,
    to: "/eventy-firmowe" as const,
  },
  {
    title: "Catering",
    desc: "Smaki Rosy w Państwa domu lub biurze — pełna obsługa wydarzeń zewnętrznych.",
    img: catering,
    to: "/catering" as const,
  },
  {
    title: "Stypy / Konsolacje",
    desc: "Dyskretna, pełna szacunku oprawa rodzinnych uroczystości pożegnalnych.",
    img: stypy,
    to: "/stypa" as const,
  },
];

export function Offers() {
  return (
    <section id="oferta" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rose-divider mb-4" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Nasza oferta
          </p>
          <h2 className="mt-3 text-balance text-3xl sm:text-4xl md:text-5xl">
            Organizujemy przyjęcia, które zostają w pamięci
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Wybierz okazję — przygotujemy ofertę dopasowaną do Twoich oczekiwań i budżetu.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o, i) => (
            <motion.div
              key={o.title + o.to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={o.featured ? "lg:col-span-2 lg:row-span-2" : ""}
            >
              <Link
                to={o.to}
                className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`relative overflow-hidden ${o.featured ? "h-full min-h-[420px]" : "h-full min-h-[280px] aspect-[4/3] lg:aspect-auto"}`}>
                  <img
                    src={o.img}
                    alt={`${o.title} – Restauracja Rosa`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                    <h3 className={`font-display ${o.featured ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                      {o.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-white/85 md:text-base">{o.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--rose-soft)]">
                      Zobacz ofertę
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
