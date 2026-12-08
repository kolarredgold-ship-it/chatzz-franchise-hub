import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/bangarpet-chatzz-logo.webp.asset.json";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Market", href: "#market" },
  { label: "Menu", href: "#menu" },
  { label: "Models", href: "#models" },
  { label: "Advisor", href: "#advisor" },
  { label: "Outlets", href: "#presence" },
  { label: "Enquiry", href: "#enquiry" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container max-w-6xl px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2" aria-label="Bangarpet Chatzz™ home">
          <img src={logo.url} alt="Bangarpet Chatzz™" className="h-10 md:h-12 w-auto" /><span aria-hidden="true" className="self-start text-xs text-foreground">™</span>
          <span className="hidden xl:block border-l border-border pl-5 text-xs font-medium text-muted-foreground">Franchise &amp; training<br />Karnataka, India</span>
        </a>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Main navigation">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
          <Button asChild size="sm" className="rounded-md h-11 px-5">
            <a href="tel:9738959525"><Phone className="mr-1 h-4 w-4" /> Call Now</a>
          </Button>
        </nav>

        <Button variant="ghost" size="icon" className="lg:hidden shrink-0 min-h-11 min-w-11" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border bg-background pb-4 max-h-[calc(100svh-80px)] overflow-y-auto" aria-label="Mobile navigation">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-6 py-3 text-sm font-medium hover:bg-muted transition-colors">
              {l.label}
            </a>
          ))}
          <div className="px-6 pt-2">
            <Button asChild size="sm" className="w-full rounded-md h-11">
              <a href="tel:9738959525"><Phone className="mr-1 h-4 w-4" /> Call Now</a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
