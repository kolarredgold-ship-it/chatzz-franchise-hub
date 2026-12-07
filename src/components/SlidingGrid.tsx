import { Children, type ReactNode } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type SlidingGridProps = {
  children: ReactNode;
  label: string;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
};

const widths = {
  1: "basis-full",
  2: "basis-[92%] md:basis-3/5",
  3: "basis-[88%] md:basis-[45%] lg:basis-[36%]",
  4: "basis-[85%] md:basis-[45%] lg:basis-[28%]",
};

/** Manual, non-looping section browsing keeps forms and content mounted. */
export function SlidingGrid({ children, label, columns = 3, className }: SlidingGridProps) {
  const items = Children.toArray(children);
  return (
    <Carousel opts={{ align: "start", containScroll: "trimSnaps", watchDrag: (_api, event) => !(event.target instanceof Element && event.target.closest("input, textarea, select, button, a, [role='combobox']")) }} aria-label={label} className={cn("min-w-0", className)}>
      <div className="mb-5 flex justify-end gap-2">
        <CarouselPrevious aria-label={`Previous ${label}`} title={`Previous ${label}`} className="static h-11 w-11 translate-x-0 translate-y-0 rounded-md border-current bg-transparent text-inherit hover:bg-muted/20 hover:text-inherit" />
        <CarouselNext aria-label={`Next ${label}`} title={`Next ${label}`} className="static h-11 w-11 translate-x-0 translate-y-0 rounded-md border-current bg-transparent text-inherit hover:bg-muted/20 hover:text-inherit" />
      </div>
      <CarouselContent className="-ml-5 items-stretch">
        {items.map((item, index) => <CarouselItem key={index} className={cn("pl-5 [&>*]:h-full", widths[columns])} aria-label={`${index + 1} of ${items.length}`}>{item}</CarouselItem>)}
      </CarouselContent>
    </Carousel>
  );
}