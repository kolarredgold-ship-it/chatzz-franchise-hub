import { SlidingGrid } from "@/components/SlidingGrid";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const BEST_SELLERS = ["Masala Puri", "Sev Puri", "Spicy Dahi Boondi", "Sprouts Bhel"];

const menuCategories = [
  {
    name: "🥣 Pani Puri Variants",
    items: [
      { name: "Pani Puri" },
      { name: "Amchur Pani Puri" },
      { name: "Pudina Pani Puri" },
      { name: "Dahi Puri" },
    ],
  },
  {
    name: "🌶️ Puri & Masala Items",
    items: [
      { name: "Masala Puri" },
      { name: "Sev Masala" },
      { name: "Bun Masala" },
      { name: "Peanut Masala" },
      { name: "Boti Masala" },
    ],
  },
  {
    name: "🍲 Bhel Varieties",
    items: [
      { name: "Bhel Puri" },
      { name: "Sev Puri" },
      { name: "Nippat Bhel" },
      { name: "Chakli Bhel" },
      { name: "Kurkure Bhel" },
      { name: "Chips Bhel" },
      { name: "Pudina Bhel" },
      { name: "Lemon Bhel" },
      { name: "Ghee Bhel" },
      { name: "Tomato Bhel" },
      { name: "Spicy Bhel" },
      { name: "Sweet Bhel" },
      { name: "Amchur Bhel" },
      { name: "Sprouts Bhel" },
      { name: "Achar Mango Bhel" },
      { name: "Achar Lemon Bhel" },
    ],
  },
  {
    name: "🧀 Special & Fusion",
    items: [
      { name: "Cheese Puri" },
      { name: "Special Cheese Masala" },
      { name: "Chocolate Puri" },
      { name: "Chocolate Dahi Puri" },
      { name: "Layers Choco Punch" },
      { name: "Spicy Dahi Boondi" },
    ],
  },
  {
    name: "🥤 Drinks",
    items: [
      { name: "Masala Cool Drink" },
    ],
  },
  { name: "🥛 Milkshakes", items: [{ name: "Milkshake varieties" }] },
  { name: "🍔 Burgers", items: [{ name: "Burger varieties" }] },
  { name: "🍕 Pizzas", items: [{ name: "Pizza varieties" }] },
  { name: "🥪 Sandwiches", items: [{ name: "Sandwich varieties" }] },
];

const MenuSection = () => (
  <section id="menu" className="py-16 md:py-24 bg-card">
    <div className="container max-w-6xl mx-auto px-4">
      <span className="eyebrow">The flavours</span>
      <h2 className="h-sec mb-4">
        Our <span className="text-gradient">Menu</span>
      </h2>
      <p className="text-muted-foreground mb-10">A customisable menu of Bangarpet favourites and café classics.</p>

      <Accordion type="multiple">
        <SlidingGrid label="menu categories">
        {menuCategories.map((cat) => (
          <AccordionItem key={cat.name} value={cat.name} className="rounded-lg border border-border bg-background px-5">
            <AccordionTrigger className="min-h-16 gap-3 text-left font-extrabold hover:no-underline">{cat.name}</AccordionTrigger>
            <AccordionContent>
            <ul className="divide-y divide-border">
              {cat.items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-2 py-2.5 text-sm">
                  <span className="flex min-w-0 flex-wrap items-center gap-2">
                    {item.name}
                    {BEST_SELLERS.includes(item.name) && (
                      <Badge className="text-xs px-1.5 py-0 bg-accent text-accent-foreground">⭐ Best Seller</Badge>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
        </SlidingGrid>
      </Accordion>

      <p className="text-sm text-muted-foreground text-center mt-10 max-w-2xl mx-auto">
        Our menu is customisable to suit your outlet and local preferences. Ask our team about the chaat, milkshake, burger, pizza and sandwich varieties available for your location.
      </p>
    </div>
  </section>
);

export default MenuSection;
