import { motion } from "framer-motion";
import { Phone, ChevronDown, MapPin } from "lucide-react";
import hero from "@/assets/rosa/hero-banquet.jpg";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={hero}
        alt="Sala bankietowa Restauracji Rosa na Białołęce"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/55 via-foreground/40 to-foreground/70" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-4 pt-28 pb-16 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur"
        >
          <MapPin className="h-3.5 w-3.5" /> Warszawa · Białołęka
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-balance text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Idealne miejsce na <em className="not-italic text-[color:var(--rose-soft)]">rodzinne przyjęcia</em>
          <br className="hidden sm:block" /> i wyjątkowe wydarzenia
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base text-white/85 sm:text-lg"
        >
          Wesela, komunie, chrzciny, jubileusze i imprezy firmowe. Od wielu lat tworzymy
          niezapomniane chwile w sercu Białołęki — z pasją, smakiem i ciepłą, rodzinną atmosferą.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex w-full max-w-sm flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
        >
          <Button asChild size="lg" className="h-12 px-7 text-base leading-none bg-primary hover:bg-primary/90 shadow-lg">
            <a href="#kontakt">Zorganizuj przyjęcie</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 px-7 text-base leading-none border-white/50 bg-transparent text-white hover:bg-white hover:text-foreground"
          >
            <a href="#oferta">Zobacz ofertę</a>
          </Button>
        </motion.div>

        <motion.a
          href="tel:+48501384504"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 inline-flex h-14 flex-nowrap items-center justify-center gap-3 self-center rounded-full bg-white/95 px-7 text-foreground shadow-2xl ring-2 ring-[color:var(--rose-soft)]/60 transition-transform hover:scale-105"
        >
          <Phone className="h-5 w-5 flex-shrink-0 text-primary" />
          <span className="flex items-center gap-2 whitespace-nowrap leading-none">
            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Zadzwoń:</span>
            <span className="font-display text-2xl font-bold text-primary">501 384 504</span>
          </span>
        </motion.a>
      </div>

      <a
        href="#o-nas"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/80 hover:text-white"
        aria-label="Przewiń niżej"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">Przewiń</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </a>
    </section>
  );
}
