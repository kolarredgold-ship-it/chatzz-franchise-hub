import { BookOpen, MapPinned, Store } from "lucide-react";

const highlights = [
  {
    icon: BookOpen,
    title: "Learn the business",
    description: "Recipes, kitchen setup, costing, hygiene and everyday operations in one practical training program.",
  },
  {
    icon: Store,
    title: "Choose how to trade",
    description: "Start under your own brand or enquire about Bangarpet Chatzz™ franchise and branding support.",
  },
  {
    icon: MapPinned,
    title: "Plan for your locality",
    description: "Match your premises, customisable menu and budget to your city and customer traffic.",
  },
];

const AboutSection = () => (
  <section id="about" className="bg-background py-16 md:py-24">
    <div className="container mx-auto max-w-6xl px-6">
      <div className="grid gap-10 md:grid-cols-12 lg:gap-16">
        <div className="md:col-span-5">
          <span className="eyebrow text-primary">A clear starting point</span>
          <h2 className="h-sec leading-tight">Build your food business with <span className="text-primary">practical support</span></h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Bangarpet Chatzz™ brings traditional Bangarpet-style chaats and pani puri together with business training and optional brand support. Explore a Bangarpet chats franchise in Karnataka with choices for first-time and experienced food business operators.
          </p>
        </div>
        <div className="md:col-span-7">
          <ol className="divide-y divide-border border-y border-border">
            {highlights.map((highlight, index) => (
              <li key={highlight.title} className="grid gap-4 py-6 sm:grid-cols-[auto_1fr] sm:items-start">
                <div className="flex items-center gap-3 sm:w-36 sm:flex-col sm:items-start">
                  <span className="text-xs font-bold text-muted-foreground">0{index + 1}</span>
                  <highlight.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="h-card mb-2">{highlight.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{highlight.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
