import { SlidingGrid } from "@/components/SlidingGrid";
import { useState } from "react";
import { Phone, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const EnquirySection = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [model, setModel] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile.trim()) {
      toast({ title: "Mobile number is required", variant: "destructive" });
      return;
    }

    const msg = `Hi, I'm interested in Bangarpet Chatzz.%0A%0AName: ${name || "N/A"}%0AMobile: ${mobile}%0ACity: ${city || "N/A"}%0AInterested Model: ${model || "N/A"}`;
    window.open(`https://wa.me/919738959525?text=${msg}`, "_blank");
  };

  return (
    <section id="enquiry" className="py-16 md:py-24 bg-card">
      <div className="container max-w-6xl mx-auto px-4 enquiry-layout">
        <h2 className="h-sec mb-4">
          Get <span className="text-gradient">Started</span>
        </h2>
        <p className="text-muted-foreground mb-10">Fill in your details and we'll reach out!</p>

        <form onSubmit={handleSubmit} className="space-y-5 enquiry-form">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="mobile">Mobile Number *</Label>
            <Input id="mobile" type="tel" placeholder="10-digit mobile number" required value={mobile} onChange={(e) => setMobile(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="city">City / Area</Label>
            <Input id="city" placeholder="Your city or area" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div>
            <Label>Interested Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger><SelectValue placeholder="Select a model" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Training (₹50,000)">Chaat Making Training (₹50,000)</SelectItem>
                <SelectItem value="Brand & Business (₹1,50,000)">Brand & Business Model (₹1,50,000)</SelectItem>
                <SelectItem value="Café Model (₹15,00,000 total investment)">Café Model (₹15,00,000)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" size="lg" className="w-full text-base">
            <Send className="mr-2 h-5 w-5" /> Submit via WhatsApp
          </Button>
        </form>

        <SlidingGrid label="contact options" columns={1} className="mt-8">
          <Button asChild variant="outline" size="lg">
            <a href="tel:9738959525"><Phone className="mr-2 h-5 w-5" /> Call Now</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-brand text-brand hover:bg-brand/10">
            <a href="https://wa.me/919738959525?text=Hi%2C%20I%27m%20interested%20in%20Bangarpet%20ChatzZ%20franchise." target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Chat
            </a>
          </Button>
        </SlidingGrid>
      </div>
    </section>
  );
};

export default EnquirySection;
