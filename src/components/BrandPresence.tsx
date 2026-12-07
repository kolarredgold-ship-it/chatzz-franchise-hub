import { SlidingGrid } from "@/components/SlidingGrid";
import { GraduationCap, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { peopleTrained, presence } from "@/lib/presence";

const BrandPresence = () => <section id="presence" className="scroll-mt-20 presence-band bg-brand text-brand-foreground py-12 md:py-16">
  <div className="container mx-auto max-w-5xl px-4">
    <span className="eyebrow text-secondary">Our presence</span>
    <SlidingGrid label="Karnataka presence" columns={2}>
      <div><h2 className="h-sec">Rooted in <span className="text-secondary">Karnataka</span></h2><div className="mt-8 flex items-center gap-4"><GraduationCap className="h-10 w-10 text-secondary" /><div><p className="text-4xl font-extrabold">{peopleTrained}</p><p className="text-sm text-brand-foreground/80">People trained</p></div></div></div>
      <div><ul className="divide-y divide-brand-foreground/20">{presence.map(item => <li key={item.city} className="flex items-center gap-4 py-5"><MapPin className="h-6 w-6 shrink-0 text-secondary" /><div><h3 className="text-xl font-extrabold">{item.city}</h3><p className="text-sm text-brand-foreground/80">{item.detail}</p></div></li>)}</ul><Button asChild variant="outline" className="mt-6 h-auto min-h-11 whitespace-normal border-brand-foreground/30 bg-transparent text-brand-foreground hover:bg-brand-foreground/10 hover:text-brand-foreground"><a href="https://wa.me/919738959525?text=Hi%2C%20please%20share%20Bangarpet%20Chatzz%20outlet%20locations%20in%20Karnataka." target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-4 w-4 shrink-0" /> Ask about outlet locations</a></Button></div>
    </SlidingGrid>
  </div>
</section>;
export default BrandPresence;