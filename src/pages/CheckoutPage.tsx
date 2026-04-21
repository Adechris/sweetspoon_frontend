import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { RESTAURANT_PHONE, RESTAURANT_NAME } from "@/data/menu";
import { toast } from "sonner";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Phone, MapPin } from "lucide-react";
const CheckoutPage = () => {
  const { items, updateQuantity, removeItem, clearCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderType, setOrderType] = useState<string>("pickup");
  const [notes, setNotes] = useState("");

  const handleSubmitOrder = () => {
    if (!customerName.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (orderType === "delivery") {
      if (!customerPhone.trim()) {
        toast.error("Please enter your phone number for delivery");
        return;
      }
      if (!customerAddress.trim()) {
        toast.error("Please enter your delivery address");
        return;
      }
    }

    // Build WhatsApp message
    const orderLines = items.map((i) => `* ${i.quantity}x ${i.name} — ₦${(Number(i.price) * i.quantity).toLocaleString()}`).join("\n");
    const message = `*NEW ORDER — ${RESTAURANT_NAME.toUpperCase()}*\n\n*Service:* ${orderType === 'delivery' ? '🚚 Delivery' : '🏪 Pickup'}\n*Customer:* ${customerName}\n${orderType === 'delivery' ? `*Phone:* ${customerPhone}\n*Address:* ${customerAddress}\n` : ''}\n*Basket Items:*\n${orderLines}\n\n*TOTAL: ₦${totalPrice.toLocaleString()}*\n\n*Notes:* ${notes || "None"}`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${RESTAURANT_PHONE.replace('+', '')}?text=${encoded}`;

    window.open(whatsappUrl, "_blank");
    clearCart();
    toast.success("Order sent! Check WhatsApp to confirm.");
    navigate("/");
  };

  if (totalItems === 0) {
    return (
      <div className="container flex flex-col items-center justify-center py-20 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/40" />
        <h2 className="mt-4 font-display text-2xl font-bold">Your cart is empty</h2>
        <p className="mt-2 text-muted-foreground">Add some delicious items from our menu!</p>
        <Button className="mt-6" asChild>
          <Link to="/menu">Browse Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="font-display text-3xl font-bold">Checkout</h1>
      <p className="mt-1 text-muted-foreground">Review your order and submit via WhatsApp</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        {/* Cart items */}
        <div className="space-y-4 lg:col-span-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-4 rounded-xl border bg-card p-4 card-shadow">
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-muted-foreground">#{Number(item.price).toFixed(2)} each</p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center font-medium">{item.quantity}</span>
                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              <span className="w-20 text-right font-semibold">#{(Number(item.price) * item.quantity).toFixed(2)}</span>
              <Button size="icon" variant="ghost" onClick={() => removeItem(item.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-20 space-y-4 rounded-xl border bg-card p-6 card-shadow">
            <h3 className="font-display text-xl font-bold">Order Summary</h3>

            <div className="space-y-4">
              <div className="bg-muted/50 p-1 rounded-xl">
                <Tabs defaultValue="pickup" className="w-full" onValueChange={setOrderType}>
                  <TabsList className="grid grid-cols-2 rounded-lg bg-transparent">
                    <TabsTrigger value="pickup" className="data-[state=active]:bg-card data-[state=active]:shadow-sm rounded-md transition-all font-bold"> Pickup</TabsTrigger>
                    <TabsTrigger value="delivery" className="data-[state=active]:bg-card data-[state=active]:shadow-sm rounded-md transition-all font-bold"> Delivery</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Your name *" className="pl-10" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
              </div>

              {orderType === "delivery" && (
                <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Phone number *" className="pl-10" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea placeholder="Delivery Address *" className="pl-10" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} rows={2} />
                  </div>
                </div>
              )}

              <Textarea placeholder="Special notes (allergies, requests...)" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Items ({totalItems})</span>
                <span>#{totalPrice.toFixed(2)}</span>
              </div>
              <div className="mt-2 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">#{totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <Button className="w-full gap-2" size="lg" onClick={handleSubmitOrder}>
              Send Order via WhatsApp <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
