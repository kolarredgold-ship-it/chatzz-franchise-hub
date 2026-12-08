import { Timer, TrendingUp, Banknote } from "lucide-react";

const roiPoints = [
  { icon: Timer, label: "Break-even", value: "3–5 Months", sub: "Location-dependent" },
  { icon: TrendingUp, label: "Urban ROI", value: "High Upside", sub: "Busy zones outperform" },
  { icon: Banknote, label: "Cash Flow", value: "Strong", sub: "When execution is right" },
];

const ROISection = () => (
  <section className="bg-card py-16 md:py-24">
    <div className="container mx-auto max-w-6xl px-4">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <span className="eyebrow text-primary">Returns</span>
          <h2 className="h-sec leading-tight">Break-even &amp; <span className="text-gradient">ROI</span></h2>
        </div>
        <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-3 md:col-span-2">
          {roiPoints.map(point => (
            <div key={point.label} className="py-2 sm:px-4">
              <point.icon className="mb-4 h-7 w-7 text-primary" />
              <p className="text-3xl font-extrabold text-gradient">{point.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{point.label} · {point.sub}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-sm text-muted-foreground">These planning references are not guaranteed earnings or a promised recovery period. Validate your sales, rent, staffing and operating costs for the specific location before investing.</p>
    </div>
  </section>
);

export default ROISection;
