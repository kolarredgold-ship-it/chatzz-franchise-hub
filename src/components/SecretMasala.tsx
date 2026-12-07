import { SlidingGrid } from "@/components/SlidingGrid";
import { Flame, Package, Truck, Lock } from "lucide-react";

const highlights = [
  { icon: Flame, text: "Our signature Secret Masala is available separately." },
  { icon: Package, text: "One-Month Masala Package" },
  { icon: Truck, text: "Delivery Charges Extra" },
];

const SecretMasala = () => (
  <section className="py-20 md:py-32 bg-foreground text-background">
    <div className="container max-w-5xl mx-auto px-4">
      <div className="mb-10 max-w-2xl">
        <span className="eyebrow text-secondary">
          Signature Offering
        </span>
        <h2 className="h-sec mb-4">
          🌶️ Secret <span className="text-secondary">Masala</span>
        </h2>
        <p className="text-background/60 max-w-xl">
          The soul of every Bangarpet Chatzz dish — crafted with proprietary spice blends.
        </p>
      </div>

      <SlidingGrid label="secret masala" columns={2}>
        {/* Left: package highlights */}
        <div className="border-t border-background/20 pt-8">
          <ul className="space-y-5">
            {highlights.map((h) => (
              <li key={h.text} className="flex items-start gap-4">
                <div className="shrink-0 w-11 h-11 rounded-md bg-secondary/20 flex items-center justify-center">
                  <h.icon className="h-5 w-5 text-secondary" />
                </div>
                <p className="text-sm md:text-base font-medium pt-2">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: What makes it special */}
        <div className="relative border-l-2 border-primary pl-6 md:pl-8 py-4">
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="h-6 w-6 text-primary-foreground" />
              <h3 className="text-xl md:text-2xl font-extrabold text-primary-foreground">
                What Makes It Special?
              </h3>
            </div>
            <p className="text-primary-foreground/90 leading-relaxed">
              Our Secret Masala is a <strong>proprietary blend</strong> made from multiple spices.
              The exact recipe is <strong>confidential</strong> and shared only with authorized franchise partners under strict terms.
            </p>
            <div className="mt-6 inline-block py-2 text-primary-foreground text-xs font-bold uppercase tracking-wider">
              🔒 Recipe Confidential
            </div>
          </div>
        </div>
      </SlidingGrid>
    </div>
  </section>
);

export default SecretMasala;
