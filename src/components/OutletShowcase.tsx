import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import shopReal from "@/assets/shop-real.asset.json";
import shopMockup from "@/assets/shop-mockup.asset.json";

const outlets = [
  { image: shopReal.url, alt: "Bangarpet Chatzz™ live outlet with customers", label: "Live in Bangalore", title: "Peak Evening Rush", description: "A look at service during a busy evening at one of our live outlets." },
  { image: shopMockup.url, alt: "Bangarpet Chatzz™ branded outlet mockup", label: "Outlet mockup", title: "Signature Branding", description: "Bright branding for a Bangarpet Chatzz™ outlet." },
];

const OutletShowcase = () => (
  <section id="outlet-showcase" className="bg-background py-16 md:py-24">
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <span className="eyebrow md:col-span-2">Outlet gallery</span>
        <h2 className="h-sec">Real store. Clear <span className="text-gradient">branding</span>.</h2>
        <p className="max-w-2xl text-muted-foreground md:self-end">See a live Bangarpet Chatzz™ outlet and a clearly labelled branding mockup.</p>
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
    </div>
  </section>
);
export default OutletShowcase;
