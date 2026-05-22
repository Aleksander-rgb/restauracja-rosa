import { motion } from "framer-motion";
import { Heart, Users, Utensils, Calendar } from "lucide-react";
import img1 from "@/assets/rosa/wesele-rosa-sala-gorna-stoly.jpg";
import img2 from "@/assets/rosa/wesele-rosa-kawiarenka.jpg";

const stats = [
  { icon: Calendar, value: "20+", label: "lat doświadczenia" },
  { icon: Users, value: "1000+", label: "zorganizowanych przyjęć" },
  { icon: Heart, value: "100%", label: "rodzinnej atmosfery" },
  { icon: Utensils, value: "2", label: "sale bankietowe" },
];

export function About() {
  return (
    <section id="o-nas" className="bg-warm-gradient py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src={img1}
                alt="Sala bankietowa Rosa"
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
              />
              <img
                src={img2}
                alt="Kawiarenka Rosa"
                className="mt-10 aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-2xl border-2 border-primary/30 md:block" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="rose-divider mb-4" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              O Restauracji Rosa
            </p>
            <h2 className="mt-3 text-balance text-3xl sm:text-4xl md:text-5xl">
              Rodzinna restauracja z duszą i wieloletnią tradycją
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Restauracja Rosa to miejsce, w którym połączyliśmy kuchnię polską z nowoczesnymi
              trendami kuchni europejskiej. Od ponad dwudziestu lat na warszawskiej Białołęce
              tworzymy niepowtarzalne przyjęcia — zarówno kameralne, jak i te bardziej
              spektakularne.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Każde wydarzenie traktujemy indywidualnie. Dopasowujemy menu, dekoracje i obsługę
              do Państwa potrzeb, by każdy gość czuł się jak u siebie.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-card p-4">
                  <s.icon className="h-5 w-5 text-primary" />
                  <div className="mt-2 font-display text-2xl text-foreground md:text-3xl">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground md:text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
