import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MenuCard } from "@/components/MenuCard";
import { useMenu } from "@/context/MenuContext";
import { RESTAURANT_NAME } from "@/data/menu";
import { ArrowRight, ChefHat, Truck, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const { menuItems } = useMenu();
  const featured = menuItems.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <img src={heroBg} alt="Restaurant ambiance" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
        <div className="container relative z-10 py-20">
          <div className="max-w-xl animate-fade-in">
            <h1 className="font-display text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
              Fresh Food,<br />
              <span className="text-primary">Bold Flavors</span>
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Welcome to {RESTAURANT_NAME}. Every dish tells a story of passion, freshness, and flavor.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/menu">View Menu <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: ChefHat, title: "Chef's Specials", desc: "Curated daily by our expert chefs" },
            { icon: Truck, title: "Fast Delivery", desc: "Hot food at your door in 30 minutes" },
            { icon: Star, title: "5-Star Quality", desc: "Made with premium, fresh ingredients" },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-4 rounded-xl border bg-card p-6 card-shadow">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured menu */}
      <section className="bg-accent/50 py-16">
        <div className="container">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold">Popular Dishes</h2>
              <p className="mt-1 text-muted-foreground">Our guests' favorites</p>
            </div>
            <Button variant="link" asChild>
              <Link to="/menu">See all <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
