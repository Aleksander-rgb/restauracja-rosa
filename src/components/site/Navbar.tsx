import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import logo from "@/assets/rosa/logo.png";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/#oferta", label: "Oferta" },
  { href: "/#o-nas", label: "O nas" },
  { href: "/#galeria", label: "Galeria" },
  { href: "/#opinie", label: "Opinie" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-white ${
        scrolled ? "shadow-sm border-b border-border" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <a href="#top" className="flex items-center gap-2">
          <img src={logo} alt="Restauracja Rosa" className="h-10 w-auto md:h-12" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+48501384504"
            className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-lg font-bold text-primary ring-1 ring-primary/30 transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <span className="flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap">
              <Phone className="h-5 w-5 flex-shrink-0 self-center" />
              <span className="leading-none">501 384 504</span>
            </span>
          </a>
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
            <a href="/#kontakt">Zapytaj o termin</a>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-foreground"
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 text-base font-medium text-foreground/90 border-b border-border/50"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+48501384504"
              className="mt-3 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-primary-foreground font-semibold"
            >
              <Phone className="h-4 w-4" /> Zadzwoń: 501 384 504
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
