import { SlidingGrid } from "@/components/SlidingGrid";
import { CalendarX, ShieldOff, HandCoins } from "lucide-react";

const policies = [
  { icon: CalendarX, title: "NO EMI", desc: "No Installment Facility" },
  { icon: ShieldOff, title: "NO SECURITY DEPOSIT", desc: "Zero refundable deposit" },
  { icon: HandCoins, title: "FULL PAYMENT", desc: "Required Before the Process Begins" },
];

const PaymentPolicy = () => (
  <section className="py-20 md:py-32 bg-background">
    <div className="container max-w-5xl mx-auto px-4">
      <div className="text-center mb-12">
        <span className="eyebrow text-primary">Policy</span>
        <h2 className="h-sec mb-4">
          Payment <span className="text-gradient">Policy</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Clear, upfront terms — no hidden charges, no surprises.
        </p>
      </div>

      <div className="border-y border-border py-8 md:py-10">
        <SlidingGrid label="payment policies">
          {policies.map((p) => (
            <div key={p.title} className="flex flex-col items-center text-center px-4 pt-8 sm:pt-0 first:pt-0">
              <div className="relative w-12 h-12 mb-4 rounded-md bg-primary/10 flex items-center justify-center">
                <p.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-extrabold text-base md:text-lg mb-1">
                {p.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </SlidingGrid>
      </div>
    </div>
  </section>
);

export default PaymentPolicy;
