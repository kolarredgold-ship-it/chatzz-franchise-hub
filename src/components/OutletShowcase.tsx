import { MapPin, Sparkles, Users } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import shopReal from "@/assets/shop-real.asset.json";
import shopMockup from "@/assets/shop-mockup.asset.json";

const outlets = [
  { image: shopReal.url, alt: "Bangarpet Chatzz™ live outlet with customers", label: "Live in Bangalore", title: "Peak Evening Rush", description: "Our outlets thrive between 5 PM – 9:30 PM when customer demand peaks." },
  { image: shopMockup.url, alt: "Bangarpet Chatzz™ branded outlet mockup", label: "Outlet mockup", title: "Signature Branding", description: "Bright branding for a Bangarpet Chatzz™ outlet." },
];

const OutletShowcase = () => (
  <section id="outlet-showcase" className="py-16 md:py-24 bg-background">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="grid gap-4 md:grid-cols-2 mb-8">
        <span className="eyebrow md:col-span-2">Live Outlet</span>
        <h2 className="h-sec">Real Stores. Real <span className="text-gradient">Footfall</span>.</h2>
        <p className="text-muted-foreground max-w-2xl md:self-end">See what a Bangarpet Chatzz™ outlet looks like — bright branding, hungry customers, high evening turnover.</p>
      </div>
      <Carousel opts={{ align: "start", containScroll: "trimSnaps" }} aria-label="Bangarpet Chatzz™ stores">
        <div className="mb-5 flex justify-end gap-3">
          <CarouselPrevious title="Previous store" aria-label="Previous store" className="static h-11 w-11 translate-x-0 translate-y-0 rounded-md" />
          <CarouselNext title="Next store" aria-label="Next store" className="static h-11 w-11 translate-x-0 translate-y-0 rounded-md" />
        </div>
        <CarouselContent className="-ml-5">
          {outlets.map(outlet => <CarouselItem key={outlet.title} className="basis-[90%] pl-5 md:basis-3/5">
            <article className="h-full overflow-hidden rounded-lg border border-border bg-card">
              <img src={outlet.image} alt={outlet.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-5 md:p-6">
                <p className="mb-2 text-xs font-bold uppercase text-primary">{outlet.label}</p>
                <h3 className="text-xl font-extrabold">{outlet.title}</h3>
                <p className="mt-3 min-h-16 text-sm text-muted-foreground">{outlet.description}</p>
              </div>
            </article>
          </CarouselItem>)}
        </CarouselContent>
      </Carousel>
      <div className="mt-8 grid grid-cols-3 gap-3 border-y border-border py-5">
        {[{ icon: MapPin, label: "Prime Spots" }, { icon: Users, label: "Daily Repeat" }, { icon: Sparkles, label: "Hygienic" }].map(item => <div key={item.label} className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">
          <item.icon className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <span className="text-xs font-bold">{item.label}</span>
        </div>)}
      </div>
    </div>
  </section>
);
export default OutletShowcase;
