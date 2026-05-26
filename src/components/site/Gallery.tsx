import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import g1 from "@/assets/rosa/wesele-rosa-sala-gorna.jpg";
import g2 from "@/assets/rosa/wesele-rosa-stol-mlodych.jpg";
import g3 from "@/assets/rosa/wesele-rosa-kawiarenka.jpg";
import g4 from "@/assets/rosa/wesele-rosa-serca-panstwo-mlodzi.jpg";
import g5 from "@/assets/rosa/wesele-rosa-sala-gorna-stoly.jpg";
import g6 from "@/assets/rosa/Biale-Kwiaty-Komunia.jpg";
import g7 from "@/assets/rosa/Nakrycie-Sala-Dolna-Komunia.jpg";
import g8 from "@/assets/rosa/Rosa-Nakrycie-Komunia.jpg";
import g9 from "@/assets/rosa/Aniol-Komunia.jpg";
import g10 from "@/assets/rosa/Owoce-Ciasta-Komunia.jpg";
import g11 from "@/assets/rosa/IMG_2194.jpg";
import g12 from "@/assets/rosa/IMG_2261.jpg";
import g13 from "@/assets/rosa/IMG_1925.jpg";
import g14 from "@/assets/rosa/IMG_2010.jpg";
import g15 from "@/assets/rosa/IMG_2003.jpg";
import g16 from "@/assets/rosa/IMG_2226.jpg";
import g17 from "@/assets/rosa/DSC01388.jpg";
import g18 from "@/assets/rosa/DSC01464.jpg";
import g19 from "@/assets/rosa/slodki-stol.jpg";
import g20 from "@/assets/rosa/krewetki-czosnek.jpg";
import g21 from "@/assets/rosa/camembert-zurawina.jpg";
import n1 from "@/assets/rosa/new-stol-rustykalny.jpg";
import n2 from "@/assets/rosa/new-sala-wesele.jpg";
import n3 from "@/assets/rosa/new-sala-lampki.jpg";
import n4 from "@/assets/rosa/new-urodziny-50.jpg";
import n5 from "@/assets/rosa/new-slodki-stol-2.jpg";
import n6 from "@/assets/rosa/new-ciasta-owoce.jpg";
import n7 from "@/assets/rosa/new-stol-fiolet.jpg";
import n8 from "@/assets/rosa/new-stol-roza.jpg";
import n9 from "@/assets/rosa/new-sala-fioletowa.jpg";

const images = [n2, g19, n1, n8, g20, n3, n5, g7, n9, g21, n7, g8, n4, g13, g9, g14, n6, g10, g16, g17, g18];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const next = () => setActive((i) => (i === null ? null : (i + 1) % images.length));
  const prev = () => setActive((i) => (i === null ? null : (i - 1 + images.length) % images.length));

  return (
    <section id="galeria" className="bg-secondary/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rose-divider mb-4" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Galeria</p>
          <h2 className="mt-3 text-balance text-3xl sm:text-4xl md:text-5xl">
            Sale, dekoracje, smaki — zobacz, jak to u nas wygląda
          </h2>
        </div>

        <div className="mt-12 columns-2 gap-3 md:columns-3 lg:columns-4 [&>*]:mb-3">
          {images.map((src, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              onClick={() => setActive(i)}
              className="group relative block w-full overflow-hidden rounded-xl"
            >
              <img
                src={src}
                alt={`Galeria Restauracji Rosa ${i + 1}`}
                loading="lazy"
                className="w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/20" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/95 p-4"
            onClick={() => setActive(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setActive(null); }}
              className="absolute top-5 right-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              aria-label="Zamknij"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
              aria-label="Poprzednie"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              src={images[active]}
              alt="Powiększenie"
              className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
              aria-label="Następne"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
