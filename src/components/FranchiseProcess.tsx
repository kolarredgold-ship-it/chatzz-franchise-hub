import { SlidingGrid } from "@/components/SlidingGrid";
import { MousePointerClick, CreditCard, Landmark, Mail, Truck, UserCheck, PlayCircle } from "lucide-react";

const steps = [
  { icon: MousePointerClick, text: "Choose your preferred business model." },
  { icon: CreditCard, text: "Complete the full payment." },
  { icon: Landmark, text: "Payment is made to the company's official bank account." },
  { icon: Mail, text: "Agreement is sent via email." },
  { icon: Truck, text: "Sign the agreement and send the physical copy through Post/Courier." },
  { icon: UserCheck, text: "After receiving the signed agreement and payment, training begins." },
  { icon: PlayCircle, text: "Training is provided either: Online (Recorded) or Offline (3–6 Days)." },
];

const FranchiseProcess = () => (
  <section className="py-16 md:py-24 bg-brand">
    <div className="container max-w-6xl mx-auto px-4">
      <div className="mb-10 max-w-2xl">
        <span className="eyebrow text-secondary">How It Works</span>
        <h2 className="h-sec text-brand-foreground mb-4">
          Franchise <span className="text-secondary">Process</span>
        </h2>
        <p className="text-brand-foreground/70 max-w-xl">
          A clear, step-by-step onboarding — the same for both Model 1 and Model 2.
        </p>
      </div>

      <div>
        <SlidingGrid label="franchise steps" columns={2}>
          {steps.map((s, i) => (
            <div key={i} className="flex items-start gap-4 py-5 border-t border-brand-foreground/20">
              <div className="shrink-0 relative">
                <div className="w-11 h-11 rounded-md bg-brand-foreground/10 text-secondary flex items-center justify-center font-extrabold text-lg">
                  {i + 1}
                </div>
              </div>
              <div className="flex-1 flex items-start justify-between gap-4">
                <p className="text-sm md:text-base font-medium text-brand-foreground">{s.text}</p>
                <div className="shrink-0 w-10 h-10 rounded-md bg-brand-foreground/10 flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-secondary" />
                </div>
              </div>
            </div>
          ))}
        </SlidingGrid>
      </div>
    </div>
  </section>
);

export default FranchiseProcess;
