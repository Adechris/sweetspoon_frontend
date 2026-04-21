import { MenuItem } from "@/types/menu";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Plus, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(item);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border bg-card card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {item.image_url || item.image ? (
          <img src={item.image_url || item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-accent">
            <UtensilsCrossed className="h-12 w-12 text-primary/30" />
          </div>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
          {item.category_name || item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg font-semibold">{item.name}</h3>
        <p className="flex-1 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-primary">#{Number(item.price).toFixed(2)}</span>
          <Button size="sm" onClick={handleAdd} className="gap-1">
            <Plus className="h-4 w-4" /> Add
          </Button>
        </div>
      </div>
    </div>
  );
}
