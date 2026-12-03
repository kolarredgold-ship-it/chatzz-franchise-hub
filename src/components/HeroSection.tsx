import { useEffect, useMemo, useState } from "react";
import { MessageCircle, ArrowRight, GraduationCap, Store, Coffee, Sparkles } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import shopMockup from "@/assets/shop-mockup.asset.json";

const WHATSAPP_URL = "https://wa.me/919738959525?text=Hi%2C%20I%27m%20interested%20in%20the%20Bangarpet%20Chatzz%20franchise.%20Please%20share%20details.";

const slides = [
  {
    icon: Sparkles,
    badge: "Bangarpet Chats Franchise",
    quote: "Be Your Own Boss. Build Your Own Future.",
    title: "Bangarpet Chatzz",
    line: "Explore a Bangarpet chats franchise with Bangarpet Chatzz — authentic chaat and pani puri recipes, business training and branding support.",
    cta: { label: "Explore Models", href: "#models" },
  },
  {
    icon: GraduationCap,
    badge: "Model 1 · Business Training",
    quote: "Learn Today. Build Tomorrow.",
    title: "Business Training Program",
    line: "Master authentic recipes, kitchen setup, operations, costing and hygiene — then launch under your own brand.",
    cta: { label: "See Training Details", href: "#models" },
  },
  {
    icon: Store,
    badge: "Model 2 · Franchise & Branding",
    quote: "Your Dream. Our Brand.",
    title: "Franchise & Branding",
    line: "Everything in the training program, plus the right to use the Bangarpet Chatzz brand with full branding support.",
    cta: { label: "See Franchise Details", href: "#models" },
  },
  {
    icon: Store,
    badge: "Outlet Format · Kiosk",
    quote: "Start Small. Think Big.",
    title: "Kiosk Model",
    line: "Explore a compact counter-service format for pani puri, chaats and takeaway, with indicative planning specifications.",
    cta: { label: "See Kiosk Specs", href: "#outlet-models" },
  },
  {
    icon: Coffee,
    badge: "Outlet Format · Café",
    quote: "Build Your Own Café Culture.",
    title: "Café Model",
    line: "A larger seated format with chaats, milkshakes, burgers, pizzas and sandwiches for high-street neighbourhoods.",
    cta: { label: "See Café Specs", href: "#outlet-models" },
  },
];

const HeroSection = () => {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const autoplay = useMemo(() => Autoplay({ active: !reducedMotion, delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true }), [reducedMotion]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  return (
    <section className="relative overflow-hidden flex items-center bg-foreground">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={shopMockup.url}
          alt="Bangarpet Chatzz outlet"
          className="w-full h-full object-cover"
        />
        {/* Overlay gradients for readability */}
        <div className="absolute inset-0 bg-foreground/65" />
      </div>

      <Carousel
        opts={{ loop: true }}
        plugins={[autoplay]}
        className="relative w-full"
        aria-label="Bangarpet Chatzz business models"
      >
        <CarouselContent className="ml-0">
          {slides.map((slide, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            return (
            <CarouselItem key={slide.title} className="pl-0">
              <div className="container relative max-w-6xl mx-auto px-6 md:px-10 pt-8 pb-20 min-h-[480px] md:min-h-[620px] flex flex-col items-start justify-center text-left">
                <span className="flex items-center gap-2 mb-4 text-xs font-bold uppercase text-secondary">
                  <slide.icon className="h-4 w-4 shrink-0" aria-hidden="true" />{slide.badge}
                </span>
                <Heading className="max-w-3xl text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-3 text-background">
                  {slide.title}
                </Heading>
                <p className="max-w-xl text-secondary text-base md:text-xl font-extrabold mb-4">
                  {slide.quote}
                </p>
                <p className="text-sm md:text-base text-background/90 mb-6 max-w-xl leading-relaxed">
                  {slide.line}
                </p>
                <div className="grid grid-cols-2 sm:flex w-full sm:w-auto gap-3">
                  <Button asChild size="lg" className="h-auto min-h-12 text-xs md:text-sm px-3 md:px-5 rounded-md whitespace-normal">
                    <a href={slide.cta.href}>{slide.cta.label} <ArrowRight className="ml-2 h-5 w-5" /></a>
                  </Button>
                  <Button asChild size="lg" className="h-auto min-h-12 text-xs md:text-sm px-3 md:px-5 rounded-md bg-background text-foreground hover:bg-background/90 whitespace-normal">
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Enquiry
                    </a>
                  </Button>
                </div>
              </div>
            </CarouselItem>
          );})}
        </CarouselContent>

        <div className="absolute bottom-5 right-6 md:right-10 flex gap-2">
          <CarouselPrevious title="Previous slide" className="static translate-y-0 h-11 w-11 rounded-md border-background/40 bg-foreground/40 text-background hover:bg-background/20 hover:text-secondary" />
          <CarouselNext title="Next slide" className="static translate-y-0 h-11 w-11 rounded-md border-background/40 bg-foreground/40 text-background hover:bg-background/20 hover:text-secondary" />
        </div>
      </Carousel>

    </section>
  );
};

export default HeroSection;
