import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { CheckCircle2, Calendar, Users, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().trim().min(2, "Imię jest wymagane").max(80),
  phone: z.string().trim().min(7, "Podaj numer telefonu").max(20),
  email: z.string().trim().email("Niepoprawny email").max(120),
  date: z.string().optional(),
  guests: z.string().optional(),
  message: z.string().max(1000).optional(),
});

export type InquiryFormProps = {
  eventType: string;
};

export function InquiryForm({ eventType }: InquiryFormProps) {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      date: String(fd.get("date") || ""),
      guests: String(fd.get("guests") || ""),
      message: String(fd.get("message") || ""),
    };
    const res = schema.safeParse(data);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => {
        errs[String(i.path[0])] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <section id="zapytanie" className="bg-secondary/30 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rose-divider mb-4" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Zapytanie ofertowe
          </p>
          <h2 className="mt-3 text-balance text-3xl sm:text-4xl md:text-5xl">
            Zarezerwuj termin
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Odpowiadamy zwykle tego samego dnia. Najpilniej — telefonicznie.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-10"
        >
          {sent ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-14 w-14 text-primary" />
              <h3 className="mt-4 font-display text-3xl">Dziękujemy!</h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                Otrzymaliśmy Twoje zapytanie o{" "}
                <strong className="text-foreground">{eventType}</strong>.
                Skontaktujemy się z Tobą w ciągu 24 godzin.
                <br />
                W pilnych sprawach: <strong>501 384 504</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              {/* Event type badge */}
              <div className="flex items-center justify-between rounded-xl bg-primary/5 px-4 py-3">
                <span className="text-sm text-muted-foreground">
                  Rodzaj przyjęcia
                </span>
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {eventType}
                </span>
              </<parameter name="file_path">src/components/site/InquiryForm.tsx</parameter>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="inq-name">Imię i nazwisko *</Label>
                  <Input
                    id="inq-name"
                    name="name"
                    placeholder="Jan Kowalski"
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inq-phone">Telefon *</Label>
                  <Input
                    id="inq-phone"
                    name="phone"
                    type="tel"
                    placeholder="501 234 567"
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="inq-email">E-mail *</Label>
                <Input
                  id="inq-email"
                  name="email"
                  type="email"
                  placeholder="ty@email.pl"
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="inq-date" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Planowana data
                  </Label>
                  <Input id="inq-date" name="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inq-guests" className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    Liczba gości
                  </Label>
                  <Input
                    id="inq-guests"
                    name="guests"
                    type="number"
                    min={1}
                    placeholder="np. 50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="inq-message">Wiadomość</Label>
                <Textarea
                  id="inq-message"
                  name="message"
                  rows={4}
                  placeholder="Napisz czego szukasz — menu, dekoracje, dodatkowe atrakcje..."
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90"
              >
                <Send className="mr-2 h-4 w-4" />
                Wyślij zapytanie o {eventType.toLowerCase()}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Wysyłając formularz akceptujesz politykę prywatności.
                Nie udostępniamy danych podmiotom trzecim.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
