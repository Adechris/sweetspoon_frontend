import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RESTAURANT_NAME, RESTAURANT_ADDRESS, RESTAURANT_PHONE } from "@/data/menu";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) {
      toast.error("Please fill in name and message");
      return;
    }
    toast.success("Thank you! We'll get back to you soon.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="container py-10">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Get in Touch</h1>
      <p className="mt-1 text-muted-foreground">We'd love to hear from you</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="rounded-xl border bg-card p-6 card-shadow">
            <h3 className="font-display text-xl font-semibold">Visit Us</h3>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" />{RESTAURANT_ADDRESS}</div>
              <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" />{RESTAURANT_PHONE}</div>
              <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-primary" />Mon-Sun: 11AM - 10PM</div>
            </div>
          </div>

          <div className="rounded-xl border bg-accent/50 p-6">
            <h3 className="font-display text-xl font-semibold">Reservations</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              For reservations of 6 or more, please call us directly or send a message below.
            </p>
          </div>
        </div>

        {/* Feedback form */}
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6 card-shadow">
          <h3 className="font-display text-xl font-semibold">Send Feedback</h3>
          <Input placeholder="Your name *" value={name} onChange={(e) => setName(e.target.value)} />
          <Input type="email" placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Textarea placeholder="Your message *" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} />
          <Button type="submit" className="gap-2">
            <Send className="h-4 w-4" /> Send Message
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
