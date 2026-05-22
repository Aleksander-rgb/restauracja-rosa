import { Phone, MessageCircle } from "lucide-react";

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden">
      <div className="flex gap-2">
        <a
          href="tel:+48501384504"
          className="flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
        >
          <Phone className="h-4 w-4" /> Zadzwoń
        </a>
        <a
          href="#kontakt"
          className="flex flex-1 items-center justify-center gap-2 rounded-md border border-primary bg-background px-4 py-3 text-sm font-semibold text-primary"
        >
          <MessageCircle className="h-4 w-4" /> Napisz
        </a>
      </div>
    </div>
  );
}
