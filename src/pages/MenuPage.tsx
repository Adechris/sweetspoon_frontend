import { useState } from "react";
import { useMenu } from "@/context/MenuContext";
import { MenuCard } from "@/components/MenuCard";

const MenuPage = () => {
  const { menuItems, categories } = useMenu();
  const [active, setActive] = useState<string>("All");

  const categoryNames = ["All", ...categories.map(c => c.name)];
  const filtered = active === "All" ? menuItems : menuItems.filter((i) => i.category_name === active);

  return (
    <div className="container py-10">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Our Menu</h1>
      <p className="mt-1 text-muted-foreground">Explore our carefully crafted dishes</p>

      {/* Category tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categoryNames.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${active === cat
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/70"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-muted-foreground">No items in this category yet.</p>
      )}
    </div>
  );
};

export default MenuPage;
