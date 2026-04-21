import { RESTAURANT_NAME, RESTAURANT_ADDRESS } from "@/data/menu";
import { UtensilsCrossed, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-bold text-primary">
              <UtensilsCrossed className="h-5 w-5" />
              {RESTAURANT_NAME}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Fresh food, bold flavors. Every dish tells a story.</p>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{RESTAURANT_ADDRESS}</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" />+1 (234) 567-890</div>
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" />Mon-Sun: 11AM - 10PM</div>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Follow Us</p>
            <p className="mt-1">Instagram · Facebook · Twitter</p>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {RESTAURANT_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
