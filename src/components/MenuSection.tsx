import { Badge } from "@/components/ui/badge";

const BEST_SELLERS = ["Masala Puri", "Sev Puri", "Spicy Dahi Boondi", "Sprouts Bhel"];

const menuCategories = [
  {
    name: "🥣 Pani Puri Variants",
    items: [
      { name: "Pani Puri", price: "₹35" },
      { name: "Amchur Pani Puri", price: "₹35" },
      { name: "Pudina Pani Puri", price: "₹35" },
      { name: "Dahi Puri", price: "₹35" },
    ],
  },
  {
    name: "🌶️ Puri & Masala Items",
    items: [
      { name: "Masala Puri", price: "₹35" },
      { name: "Sev Masala", price: "₹35" },
      { name: "Bun Masala", price: "₹35" },
      { name: "Peanut Masala", price: "₹35" },
      { name: "Boti Masala", price: "₹35" },
    ],
  },
  {
    name: "🍲 Bhel Varieties",
    items: [
      { name: "Bhel Puri", price: "₹35" },
      { name: "Sev Puri", price: "₹35" },
      { name: "Nippat Bhel", price: "₹35" },
      { name: "Chakli Bhel", price: "₹35" },
      { name: "Kurkure Bhel", price: "₹35" },
      { name: "Chips Bhel", price: "₹35" },
      { name: "Pudina Bhel", price: "₹35" },
      { name: "Lemon Bhel", price: "₹35" },
      { name: "Ghee Bhel", price: "₹35" },
      { name: "Tomato Bhel", price: "₹35" },
      { name: "Spicy Bhel", price: "₹35" },
      { name: "Sweet Bhel", price: "₹35" },
      { name: "Amchur Bhel", price: "₹35" },
      { name: "Sprouts Bhel", price: "₹40" },
      { name: "Achar Mango Bhel", price: "₹35" },
      { name: "Achar Lemon Bhel", price: "₹35" },
    ],
  },
  {
    name: "🧀 Special & Fusion",
    items: [
      { name: "Cheese Puri", price: "₹50" },
      { name: "Special Cheese Masala", price: "₹50" },
      { name: "Chocolate Puri", price: "₹50" },
      { name: "Chocolate Dahi Puri", price: "₹50" },
      { name: "Layers Choco Punch", price: "₹50" },
      { name: "Spicy Dahi Boondi", price: "₹35" },
    ],
  },
  {
    name: "🥤 Drinks",
    items: [
      { name: "Masala Cool Drink", price: "₹30" },
    ],
  },
  { name: "🥛 Milkshakes", items: [{ name: "Milkshake varieties", price: "Enquire" }] },
  { name: "🍔 Burgers", items: [{ name: "Burger varieties", price: "Enquire" }] },
  { name: "🍕 Pizzas", items: [{ name: "Pizza varieties", price: "Enquire" }] },
  { name: "🥪 Sandwiches", items: [{ name: "Sandwich varieties", price: "Enquire" }] },
];

const MenuSection = () => (
  <section id="menu" className="py-16 md:py-24 bg-card">
    <div className="container max-w-6xl mx-auto px-4">
      <span className="eyebrow">The flavours</span>
      <h2 className="h-sec mb-4">
        Our <span className="text-gradient">Menu</span>
      </h2>
      <p className="text-muted-foreground mb-10">A feast of flavors waiting for your franchise!</p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {menuCategories.map((cat) => (
          <div key={cat.name} className="rounded-lg border border-border bg-background p-6">
            <h4 className="h-card mb-3 pb-4 border-b border-border">{cat.name}</h4>
            <ul className="divide-y divide-border">
              {cat.items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-2 py-2.5 text-sm">
                  <span className="flex min-w-0 flex-wrap items-center gap-2">
                    {item.name}
                    {BEST_SELLERS.includes(item.name) && (
                      <Badge className="text-xs px-1.5 py-0 bg-accent text-accent-foreground">⭐ Best Seller</Badge>
                    )}
                  </span>
                  <span className="font-semibold text-primary shrink-0 ml-2">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="text-sm text-muted-foreground text-center mt-10 max-w-2xl mx-auto">
        Prices may vary by location. Menu prices are indicative only; final selling prices depend on area, city, rent and local market conditions. Ask our team for milkshake, burger, pizza and sandwich varieties available at your location.
      </p>
    </div>
  </section>
);

export default MenuSection;
