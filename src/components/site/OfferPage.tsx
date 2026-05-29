import { motion } from "framer-motion";
import { Phone, Mail, Check, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Navbar } from "./Navbar";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { InquiryForm } from "./InquiryForm";
import { Button } from "@/components/ui/button";

export type OfferPackage = {
  name: string;
  price: string;
  duration?: string;
  includes: string[];
  highlight?: boolean;
};

export type MenuGroup = {
  title: string;
  items: string[];
};

export type OfferPageProps = {
  eyebrow: string;
  title: string;
  lead: string;
  heroImage: string;
  heroFullHeight?: boolean;
  intro: string[];
  highlights?: string[];
  packages?: OfferPackage[];
  menu?: MenuGroup[];
  notes?: string[];
  ctaLabel?: string;
  eventType?: string;
};
export function OfferPage({
  eyebrow,
  title,
  lead,
  heroImage,
  heroFullHeight,
  intro,
  highlights,
  packages,
  menu,
  notes,
  ctaLabel = "Zapytaj o termin",
  eventType,
}: OfferPageProps) {
  const ctaAnchor = eventType ? "#zapytanie" : "#kontakt";
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section
        className={`relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 ${
          heroFullHeight ? "min-h-screen flex items-center" : ""
        }`}
      >
      <section className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <img
          src={heroImage}
          alt={title}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-foreground/70 via-foreground/55 to-foreground/75" />
        <div className="mx-auto max-w-5xl px-4 text-center text-white md:px-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur"
          >
            {eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-balance text-4xl leading-[1.05] sm:text-5xl md:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-5 max-w-2xl text-base text-white/90 sm:text-lg"
          >
            {lead}
          </motion.p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-7 bg-primary hover:bg-primary/90 shadow-lg">
              <a href={ctaAnchor}>{ctaLabel}</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-7 border-white/50 bg-transparent text-white hover:bg-white hover:text-foreground"
            >
              <a href="tel:+48501384504">
                <Phone className="mr-2 h-4 w-4" /> 501 384 504
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <span className="rose-divider mb-5" />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/85 md:text-xl">
            {intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {highlights && highlights.length > 0 && (
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-foreground/90">{h}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Packages */}
      {packages && packages.length > 0 && (
        <section className="bg-secondary/40 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Pakiety
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl">Przykładowe warianty</h2>
              <p className="mt-3 text-muted-foreground md:text-lg">
                Każdą ofertę dopasowujemy do Twoich oczekiwań, liczby gości i budżetu.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                  className={`flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg md:p-7 ${
                    p.highlight ? "border-primary ring-1 ring-primary/40" : "border-border"
                  }`}
                >
                  <h3 className="text-2xl">{p.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-4xl text-primary">{p.price}</span>
                    <span className="text-sm text-muted-foreground">/ osoba</span>
                  </div>
                  {p.duration && (
                    <p className="mt-1 text-sm text-muted-foreground">{p.duration}</p>
                  )}
                  <ul className="mt-5 space-y-2.5 text-sm text-foreground/85">
                    {p.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-6 bg-primary hover:bg-primary/90">
                    <a href={ctaAnchor}>
                      Wybieram <ArrowRight className="ml-1.5 h-4 w-4" />
                    </a>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Menu */}
      {menu && menu.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Przykładowe menu
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl">Co znajdzie się na stole</h2>
              <p className="mt-3 text-muted-foreground md:text-lg">
                Pełną kartę dopasujemy do uroczystości — mamy też opcje wege, dla dzieci i dietetyczne.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {menu.map((g) => (
                <div
                  key={g.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <h3 className="text-xl text-primary">{g.title}</h3>
                  <span className="mt-2 inline-block h-[2px] w-10 bg-primary/40" />
                  <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                    {g.items.map((it) => (
                      <li key={it} className="leading-relaxed">
                        · {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Notes */}
      {notes && notes.length > 0 && (
        <section className="pb-16 md:pb-24">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <div className="rounded-2xl border border-border bg-secondary/50 p-6 md:p-8">
              <h3 className="text-xl">Dobrze wiedzieć</h3>
              <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                {notes.map((n) => (
                  <li key={n} className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-6 md:flex-row md:p-8">
              <div>
                <h3 className="text-2xl">Sprawdź dostępność daty</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Odpowiadamy zwykle tego samego dnia.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <a href="tel:+48501384504">
                    <Phone className="mr-2 h-4 w-4" /> Zadzwoń
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="mailto:kontakt@restauracjarosa.waw.pl">
                    <Mail className="mr-2 h-4 w-4" /> Napisz
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-8 text-center text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                ← Wróć do oferty
              </Link>
            </div>
          </div>
        </section>
      )}

      {eventType && <InquiryForm eventType={eventType} />}
      <Contact />
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
