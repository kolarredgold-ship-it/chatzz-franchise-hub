import { SlidingGrid } from "@/components/SlidingGrid";
import { Zap, ShieldCheck, MapPin, Clock } from "lucide-react";

const highlights = [
  { icon: Zap, label: "Fast Service" },
  { icon: ShieldCheck, label: "Hygienic Setup" },
  { icon: MapPin, label: "Location Optimized" },
  { icon: Clock, label: "High Turnover" },
];

const AboutSection = () => (
  <section id="about" className="py-16 md:py-24 bg-background">
    <div className="container max-w-6xl mx-auto px-6">
      <div className="grid gap-8 lg:gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="eyebrow text-primary">Why It Works</span>
          <h2 className="h-sec leading-tight">Bangarpet Chats Franchise with <span className="text-primary">Bangarpet Chatzz</span></h2>
          <p className="mt-6 text-sm text-muted-foreground">Our franchise model is structured, repeatable, and location-optimized, making it ideal for both first-time entrepreneurs and experienced food business operators.</p>
        </div>
        <div className="space-y-6 md:col-span-7 md:pl-10 md:pt-8">
        <p className="text-base leading-relaxed text-muted-foreground">
          Looking for a Bangarpet chats franchise in Karnataka? Bangarpet Chatzz brings traditional Bangarpet-style chaats and pani puri together with business training and franchise branding options. Our focus is speed, hygiene, and consistency in high-footfall urban locations.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Unlike restaurants that depend on long dining cycles or cafés that rely on premium pricing, BANGARPET CHATZz operates as a high-turnover, snack-focused business designed for today's fast-moving consumers—students, office-goers, families, and evening snack lovers.
        </p>
        </div>
      </div>
      <SlidingGrid label="business highlights" columns={4} className="mt-12 py-8 border-y border-border">
        {highlights.map((h) => (
          <div key={h.label} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand/10"><h.icon className="h-5 w-5 text-brand" /></span>
            <span className="text-sm font-bold">{h.label}</span>
          </div>
        ))}
      </SlidingGrid>
    </div>
  </section>
);

export default AboutSection;
