import { useEffect, useMemo, useState } from "react";
import { MessageCircle, ArrowRight, GraduationCap, Store, Coffee, Sparkles, Pause, Play } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import shopMockup from "@/assets/shop-mockup.asset.json";
import { Link } from "react-router-dom";
import { bangarpetGuides } from "@/lib/franchise-guides";

const WHATSAPP_URL = "https://wa.me/919738959525?text=Hi%2C%20I%27m%20interested%20in%20the%20Bangarpet%20Chatzz%20franchise.%20Please%20share%20details.";

const slides = [
  {
    icon: Sparkles,
    badge: "Bangarpet Chats Franchise",
    quote: "Be Your Own Boss. Build Your Own Future.",
    title: "Bangarpet Chatzz",
    line: "Explore a Bangarpet chats franchise with Bangarpet Chatzz — authentic chaat and pani puri recipes, business training and branding support.",
    cta: { label: "Explore Models", href: "/franchise-guides/bangarpet-chats-franchise-cost" },
  },
  {
    icon: GraduationCap,
    badge: "Model 1 · Business Training",
    quote: "Learn Today. Build Tomorrow.",
    title: "Business Training Program",
    line: "Master authentic recipes, kitchen setup, operations, costing and hygiene — then launch under your own brand.",
    cta: { label: "See Training Details", href: "/franchise-guides/how-to-get-bangarpet-chats-franchise-online" },
  },
  {
    icon: Store,
    badge: "Model 2 · Franchise & Branding",
    quote: "Your Dream. Our Brand.",
    title: "Franchise & Branding",
    line: "Everything in the training program, plus the right to use the Bangarpet Chatzz brand with full branding support.",
    cta: { label: "See Franchise Details", href: "/franchise-guides/how-to-get-bangarpet-chats-franchise" },
  },
  {
    icon: Store,
    badge: "Outlet Format · Kiosk",
    quote: "Start Small. Think Big.",
    title: "Kiosk Model",
    line: "Explore a compact counter-service format for pani puri, chaats and takeaway, with indicative planning specifications.",
    cta: { label: "See Kiosk Details", href: "/franchise-guides/bangarpet-chats-franchise-price-in-karnataka" },
  },
  {
    icon: Coffee,
    badge: "Outlet Format · Café",
    quote: "Build Your Own Café Culture.",
    title: "Café Model",
    line: "A larger seated format with chaats, milkshakes, burgers, pizzas and sandwiches for high-street neighbourhoods.",
    cta: { label: "See Café Details", href: "/franchise-guides/bangarpet-chats-franchise-cost-in-bangalore" },
  },
];

const HeroSection = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const autoplay = useMemo(() => Autoplay({ active: !reducedMotion && !paused, delay: 7500, stopOnInteraction: false, stopOnMouseEnter: true, stopOnFocusIn: true }), [reducedMotion, paused]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!api) return;
    const syncSlide = () => setSelected(api.selectedScrollSnap());
    syncSlide();
    api.on("select", syncSlide);
    api.on("reInit", syncSlide);
    return () => {
      api.off("select", syncSlide);
      api.off("reInit", syncSlide);
    };
  }, [api]);

  useEffect(() => {
    if (!api || reducedMotion) return;
    if (paused) autoplay.stop();
    else autoplay.play();
  }, [api, autoplay, paused, reducedMotion]);

  return (
    <><section className="hero-slideshow relative overflow-hidden bg-foreground">
      <div className="absolute inset-0">
        <img
          src={shopMockup.url}
          alt="Bangarpet Chatzz outlet"
          className="w-full h-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="hero-shade absolute inset-0" />
      </div>

      <Carousel
        opts={{ loop: true, duration: 35 }}
        plugins={[autoplay]}
        setApi={setApi}
        className="relative w-full"
        aria-label="Bangarpet Chatzz business models"
      >
        <CarouselContent className="ml-0">
          {slides.map((slide, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            return (
            <CarouselItem key={slide.title} className="pl-0" aria-hidden={selected !== index} aria-label={`${index + 1} of ${slides.length}`}>
              <div className="hero-slide container relative max-w-6xl mx-auto px-6 md:px-10 flex flex-col items-start justify-center text-left">
                <span className="flex items-center gap-2 mb-5 text-xs font-bold uppercase text-secondary">
                  <slide.icon className="h-4 w-4 shrink-0" aria-hidden="true" />{slide.badge}
                </span>
                <Heading className="hero-slide-title max-w-3xl text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-3 text-primary-foreground">
                  {slide.title}
                </Heading>
                <p className="max-w-xl text-secondary text-base md:text-xl font-extrabold mb-4">
                  {slide.quote}
                </p>
                <p className="hero-slide-description text-sm md:text-base text-primary-foreground/90 mb-6 max-w-xl leading-relaxed">
                  {slide.line}
                </p>
                <div className="grid grid-cols-2 sm:flex w-full sm:w-auto gap-3">
                  <Button asChild size="lg" className="h-12 text-xs md:text-sm px-3 md:px-5 rounded-md whitespace-normal">
                    <Link to={slide.cta.href} tabIndex={selected === index ? 0 : -1}>{slide.cta.label} <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                  <Button asChild size="lg" className="h-12 text-xs md:text-sm px-3 md:px-5 rounded-md bg-background text-foreground hover:bg-background/90 whitespace-normal">
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" tabIndex={selected === index ? 0 : -1}>
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </CarouselItem>
          );})}
        </CarouselContent>

        <div className="absolute bottom-4 inset-x-0 container max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between gap-2">
          <div className="flex items-center" role="group" aria-label="Choose business model slide">
            {slides.map((slide, index) => (
              <Button key={slide.title} variant="ghost" size="icon" className="h-9 w-7 hover:bg-background/10" aria-label={`Show ${slide.title}`} aria-pressed={selected === index} title={slide.title} onClick={() => api?.scrollTo(index)}>
                <span className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${selected === index ? "w-5 bg-secondary" : "w-1.5 bg-primary-foreground/50"}`} />
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            {!reducedMotion && <Button variant="ghost" size="icon" className="h-11 w-11 text-primary-foreground hover:bg-background/10 hover:text-secondary" title={paused ? "Play slideshow" : "Pause slideshow"} aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused((value) => !value)}>
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </Button>}
            <CarouselPrevious title="Previous slide" className="static translate-y-0 h-11 w-11 rounded-md border-primary-foreground/30 bg-background/10 text-primary-foreground hover:bg-background/20 hover:text-secondary" />
            <CarouselNext title="Next slide" className="static translate-y-0 h-11 w-11 rounded-md border-primary-foreground/30 bg-background/10 text-primary-foreground hover:bg-background/20 hover:text-secondary" />
          </div>
        </div>
      </Carousel>

    </section>
    <nav className="border-b border-border bg-background" aria-label="Bangarpet chats franchise answers">
      <div className="container max-w-6xl mx-auto px-6 md:px-10 py-6">
        <h2 className="h-card mb-4">Bangarpet chats franchise: your questions answered</h2>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {bangarpetGuides.map(guide => <li key={guide.slug}><Link to={`/franchise-guides/${guide.slug}`} className="flex items-start gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" /><span>{guide.title}</span></Link></li>)}
        </ul>
      </div>
    </nav></>
  );
};

export default HeroSection;
