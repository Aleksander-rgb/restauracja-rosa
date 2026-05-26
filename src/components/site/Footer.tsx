import logo from "@/assets/rosa/logo.png";
import { Facebook, Instagram, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40 py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <img src={logo} alt="Restauracja Rosa" className="h-14 w-auto mix-blend-multiply" />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Rodzinna restauracja i sala bankietowa na warszawskiej Białołęce.
              Organizujemy wesela, komunie, chrzciny, jubileusze i eventy firmowe.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.facebook.com/restauracjarosa/?locale=pl_PL"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border bg-card p-2 text-foreground/70 hover:text-primary hover:border-primary"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/restauracja_rosa/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border bg-card p-2 text-foreground/70 hover:text-primary hover:border-primary"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground">Nawigacja</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#oferta" className="text-muted-foreground hover:text-primary">Oferta</a></li>
              <li><a href="#galeria" className="text-muted-foreground hover:text-primary">Galeria</a></li>
              
              <li><a href="#kontakt" className="text-muted-foreground hover:text-primary">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground">Kontakt</h4>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                <span>ul. Modlińska 121<br />03-186 Warszawa</span>
              </li>
              <li>
                <a href="tel:+48501384504" className="flex items-center gap-2 text-foreground hover:text-primary">
                  <Phone className="h-4 w-4 text-primary" /> 501 384 504
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Restauracja Rosa. Wszelkie prawa zastrzeżone.</p>
          <p>Białołęka · Warszawa</p>
        </div>
      </div>
    </footer>
  );
}
