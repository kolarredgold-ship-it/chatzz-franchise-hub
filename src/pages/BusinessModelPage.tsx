import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Coffee, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHead } from "@/components/PageHead";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import { programModels } from "@/lib/program-models";
import { outletModels, outletEnquiry } from "@/lib/outlet-models";
import { bangarpetGuides } from "@/lib/franchise-guides";

export default function BusinessModelPage() {
  const { slug } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  const program = programModels.find(model => model.slug === slug);
  const cafe = slug === "cafe" ? outletModels.find(model => model.id === "cafe") : undefined;
  if (!program && !cafe) return <NotFound />;
  const title = program?.title ?? cafe?.title ?? "";
  const tag = program?.tag ?? "Model 3";
  const amount = program?.fee ?? cafe?.investment ?? 0;
  const Icon = program?.icon ?? Coffee;
  const intro = cafe?.description ?? (program?.slug === "business-training"
    ? "Learn the recipes, preparation and daily operations of a chaat-led food business, then operate under your own brand. This training program is not a franchise."
    : "Build a chaat-led business with Bangarpet Chatzz™ brand-use rights, training and branding support, subject to company terms and location approval.");
  const enquiry = cafe ? outletEnquiry(title, amount) : `https://wa.me/919738959525?text=${encodeURIComponent(`Hi, I'm interested in Bangarpet Chatzz™ ${tag}: ${title}, with a ₹${amount.toLocaleString("en-IN")} program fee. My city is __ and my budget is __. Please share written inclusions, training arrangements and payment terms.`)}`;
  return <div className="min-h-screen bg-background text-foreground">
    <PageHead title={`${tag}: ${title} | Bangarpet Chatzz™`} description={`${intro} ₹${amount.toLocaleString("en-IN")} ${cafe ? "total investment" : "program fee"}. Enquire on WhatsApp.`} path={`/models/${slug}`} />
    <header className="border-b border-border"><div className="container mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4"><Link to="/" className="text-xl font-extrabold text-primary">Bangarpet Chatzz™</Link><Button asChild variant="outline" size="sm"><Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Homepage</Link></Button></div></header>
    <main>
      <section className="border-b border-border py-10 md:py-14"><div className="container mx-auto max-w-6xl px-4">
        <span className="eyebrow text-primary">{tag} · Bangarpet chats business options</span>
        <div className="grid gap-8 md:grid-cols-3"><div className="md:col-span-2"><h1 className="h-sec max-w-3xl break-words">{title}</h1><p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p><div className="mt-6 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg" className="h-auto min-h-11 whitespace-normal"><a href={enquiry} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-5 w-5 shrink-0" /> Enquire about {tag}</a></Button><Button asChild variant="outline" size="lg"><a href="tel:9738959525"><Phone className="mr-2 h-4 w-4" /> 9738959525</a></Button></div></div>
        <div className="border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"><Icon className="mb-4 h-8 w-8 text-primary" aria-hidden="true" /><p className="text-3xl font-extrabold text-primary">₹{amount.toLocaleString("en-IN")}</p><p className="mt-2 text-sm text-muted-foreground">{cafe ? "Total outlet investment" : "Program fee — not a complete outlet-opening budget"}</p>{program?.renewal && <p className="mt-5 font-semibold">₹{program.renewal.amount.toLocaleString("en-IN")} annual brand renewal</p>}</div></div>
      </div></section>
      <section className="container mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
        <div><span className="eyebrow text-primary">{cafe ? "Outlet planning" : "Program scope"}</span><h2 className="h-sec">{cafe ? "Indicative café specifications" : "Training & support"}</h2>{program && <ul className="mt-6 space-y-4">{program.features.map(feature => <li key={feature} className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" /><span>{feature}</span></li>)}</ul>}{cafe && <dl className="mt-6 divide-y divide-border">{cafe.specifications.map(spec => <div key={spec.label} className="grid gap-2 py-4 sm:grid-cols-2"><dt className="font-semibold">{spec.label}</dt><dd className="text-muted-foreground">{spec.value}</dd></div>)}</dl>}</div>
        <div className="border-t border-border pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0"><span className="eyebrow text-primary">Before you commit</span><h2 className="h-sec">Know what your investment covers</h2>{program?.note && <ul className="mt-6 space-y-3">{program.note.items.map(item => <li key={item} className="font-semibold">{item}</li>)}</ul>}
          <p className="mt-6 leading-relaxed text-muted-foreground">{cafe ? "₹15 lakh is a total investment, not a setup-only price. Space, staffing, equipment and menu specifications are indicative, not guaranteed package inclusions. The menu is customisable to suit your outlet and local preferences." : "Program fees do not cover a complete outlet setup. Confirm premises costs, equipment, working capital and every inclusion in a written scope."}</p>
          {program?.renewal && <p className="mt-4 leading-relaxed text-muted-foreground">Brand-use rights are subject to company terms. Annual brand renewal is ₹39,999, with no royalty or monthly brand fees.</p>}
          <p className="mt-4 leading-relaxed text-muted-foreground">No EMI, no security deposit; full payment is required under our program payment policy. Landlord deposits and venue charges are separate. Confirm recurring brand terms and the itemised offer before payment; do not add program fees to total investment without clarification.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">No guaranteed earnings or investment-recovery period. Our confirmed outlet presence is in Karnataka, mostly Bengaluru, with three outlets in Kolar. 200+ people trained is a training milestone, not an outlet count. Availability at your location requires confirmation.</p>
          <Button asChild variant="outline" className="mt-6"><a href="/#advisor">Check my budget <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
        </div>
      </section>
      <section className="border-y border-border bg-card py-10"><div className="container mx-auto max-w-6xl px-4"><h2 className="h-sec">Explore the other models</h2><nav aria-label="Business model pages" className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{programModels.filter(model => model.slug !== slug).map(model => <Button asChild variant="outline" key={model.slug} className="h-auto min-h-11 whitespace-normal"><Link to={`/models/${model.slug}`}>{model.tag} · {model.title}<ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></Button>)}{!cafe && <Button asChild variant="outline"><Link to="/models/cafe">Model 3 · Café Model<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>}</nav></div></section>
      <section className="container mx-auto max-w-6xl px-4 py-12"><span className="eyebrow text-primary">Bangarpet chats guides</span><h2 className="h-sec">Costs, locations & getting started</h2><nav aria-label="Related Bangarpet chats questions" className="mt-6"><ul className="grid gap-x-10 md:grid-cols-2">{bangarpetGuides.map(guide => <li key={guide.slug} className="border-b border-border"><Link to={`/franchise-guides/${guide.slug}`} className="flex items-center justify-between gap-4 py-4 font-medium text-primary hover:underline">{guide.title}<ArrowRight className="h-4 w-4 shrink-0" /></Link></li>)}</ul></nav></section>
    </main><Footer showGuides={false} />
  </div>;
}