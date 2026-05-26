import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Phone, Mail, MapPin, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  name: z.string().trim().min(2, "Imię jest wymagane").max(80),
  phone: z.string().trim().min(7, "Podaj numer telefonu").max(20),
  email: z.string().trim().email("Niepoprawny email").max(120),
  occasion: z.string().min(1, "Wybierz rodzaj przyjęcia"),
  date: z.string().optional(),
  guests: z.string().optional(),
  message: z.string().max(1000).optional(),
});

const occasions = [
  "Wesele",
  "Komunia",
  "Chrzciny",
  "Jubileusz / Urodziny",
  "Event firmowy",
  "Stypa / Konsolacja",
  "Catering",
  "Inne",
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [occasion, setOccasion] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      occasion,
      date: String(fd.get("date") || ""),
      guests: String(fd.get("guests") || ""),
      message: String(fd.get("message") || ""),
    };
    const res = schema.safeParse(data);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <section id="kontakt" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rose-divider mb-4" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Kontakt i rezerwacje
          </p>
          <h2 className="mt-3 text-balance text-3xl sm:text-4xl md:text-5xl">
            Zapytaj o termin Twojego przyjęcia
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Odpowiadamy w ciągu 24 godzin. Najszybciej — telefonicznie.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-4"
          >
            <a
              href="tel:+48501384504"
              className="block rounded-2xl border-2 border-primary bg-primary p-6 text-primary-foreground shadow-lg transition-all hover:shadow-xl"
            >
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider opacity-90">
                <Phone className="h-5 w-5" /> Zadzwoń od razu
              </div>
              <p className="mt-2 font-display text-4xl font-bold md:text-5xl">501 384 504</p>
              <p className="mt-2 text-sm opacity-90">Najszybsza odpowiedź — odbieramy 7 dni w tygodniu</p>
            </a>

            <a
              href="mailto:kontakt@restauracjarosa.waw.pl"
              className="block rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-md"
            >
              <Mail className="h-6 w-6 text-primary" />
              <p className="mt-3 text-sm text-muted-foreground">Napisz e-mail</p>
              <p className="mt-1 font-semibold text-foreground break-all">
                kontakt@restauracjarosa.waw.pl
              </p>
            </a>

            <div className="rounded-2xl border border-border bg-card p-6">
              <MapPin className="h-6 w-6 text-primary" />
              <p className="mt-3 text-sm text-muted-foreground">Adres</p>
              <p className="mt-1 font-semibold text-foreground">ul. Modlińska 121</p>
              <p className="text-foreground">03-186 Warszawa, Białołęka</p>
            </div>

            <a
              href="https://www.google.com/search?sca_esv=7d9c60e3220b4d37&sxsrf=ANbL-n4OyXFgB7qLvmc3xxAqMvOlVkqDzQ:1779801444996&q=Restauracja%20Rosa%20-%20przyj%C4%99cia%2C%20catering%2C%20wesela%2C%20chrzciny%20Opinie&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2sTA3tTA3MzM1N7G0MLO0MDQ22sDI-IrRISi1uCSxtCgxOStRISi_OFFBV6GgqKoy68jM5MxEHYXkxJLUosy8dB2F8tTi1ByQSEZRVXJmXqWCf0FmXmbqIlaKjQAA9vO0aKAAAAA&rldimm=4875876657498698132&tbm=lcl&hl=pl-PL&sa=X&ved=0CAcQ5foLahcKEwjY2LqHhdeUAxUAAAAAHQAAAAAQBQ#lkt=LocalPoiReviews&arid=Ci9DQUlRQUNvZENodHljRjlvT2pCV2JGaFBRbWMyTTJ0SU1EQlhibVZZU3kweVVXYxAB"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border-2 border-primary/20 bg-primary/5 p-6 transition-all hover:border-primary hover:bg-primary/10"
            >
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-primary text-primary" />
                <span className="text-sm font-semibold uppercase tracking-wider text-primary">Opinie Google</span>
              </div>
              <p className="mt-2 font-semibold text-foreground">Zobacz opinie o Restauracji Rosa</p>
              <p className="mt-1 text-sm text-muted-foreground">Sprawdź, co piszą nasi Goście</p>
            </a>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Mapa - Restauracja Rosa"
                src="https://www.google.com/maps?q=Modli%C5%84ska+121,+Warszawa&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 className="h-14 w-14 text-primary" />
                <h3 className="mt-4 font-display text-3xl">Dziękujemy!</h3>
                <p className="mt-2 max-w-md text-muted-foreground">
                  Otrzymaliśmy Twoje zapytanie. Skontaktujemy się z Tobą w ciągu 24 godzin.
                  W pilnych sprawach prosimy o telefon: <strong>501 384 504</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Imię i nazwisko *</Label>
                    <Input id="name" name="name" placeholder="Jan Kowalski" />
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon *</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="501 234 567" />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input id="email" name="email" type="email" placeholder="ty@email.pl" />
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div className="space-y-2 sm:col-span-1">
                    <Label>Rodzaj przyjęcia *</Label>
                    <Select value={occasion} onValueChange={setOccasion}>
                      <SelectTrigger><SelectValue placeholder="Wybierz" /></SelectTrigger>
                      <SelectContent>
                        {occasions.map((o) => (
                          <SelectItem key={o} value={o}>{o}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.occasion && <p className="text-sm text-destructive">{errors.occasion}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Data</Label>
                    <Input id="date" name="date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests">Liczba gości</Label>
                    <Input id="guests" name="guests" type="number" min={1} placeholder="50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Wiadomość</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Opisz krótko swoje oczekiwania — menu, dekoracje, dodatkowe atrakcje..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                  Wyślij zapytanie
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Wysyłając formularz akceptujesz politykę prywatności. Nie udostępniamy danych podmiotom trzecim.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
