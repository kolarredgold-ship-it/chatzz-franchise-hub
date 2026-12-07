import { SlidingGrid } from "@/components/SlidingGrid";
import { XCircle, CheckCircle } from "lucide-react";

const competitors = [
  "Unbranded stalls",
  "Skill-dependent operators",
  "Inconsistent in hygiene and taste",
  "Lacking scalability",
];

const ourEdge = [
  "Recognizable and structured brand",
  "Standardized recipes and preparation",
  "Cleaner, more reliable than informal stalls",
  "More affordable and faster than cafés",
];

const CompetitiveEdge = () => (
  <section className="py-20 md:py-32 bg-card">
    <div className="container max-w-5xl mx-auto px-4">
      <div className="mb-10 max-w-2xl">
        <span className="eyebrow text-primary">Brand Positioning</span>
        <h2 className="h-sec mb-4">
          Competitive <span className="text-gradient">Landscape</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          The street chaat market is crowded but largely unorganized. We attract customers who already love chaat—but want trust, consistency, and speed.
        </p>
      </div>

      <SlidingGrid label="brand comparison" columns={2}>
        <div className="rounded-lg border-2 border-border bg-background p-8">
          <h3 className="h-card mb-6 text-muted-foreground">
            Most Competitors
          </h3>
          <div className="space-y-4">
            {competitors.map((c) => (
              <div key={c} className="flex items-center gap-3 text-sm text-muted-foreground">
                <XCircle className="h-5 w-5 text-destructive shrink-0" />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border-2 border-primary bg-background p-8">
          <h3 className="h-card mb-6 text-gradient">
            BANGARPET CHATZz
          </h3>
          <div className="space-y-4">
            {ourEdge.map((e) => (
              <div key={e} className="flex items-center gap-3 text-sm font-medium">
                <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                <span>{e}</span>
              </div>
            ))}
          </div>
        </div>
      </SlidingGrid>
    </div>
  </section>
);

export default CompetitiveEdge;
