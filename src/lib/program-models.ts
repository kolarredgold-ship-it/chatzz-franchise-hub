import { GraduationCap, Store } from "lucide-react";

export const programModels = [
  {
    tag: "Model 1",
    slug: "business-training",
    fee: 49999,
    icon: GraduationCap,
    title: "Business Training Program",
    
    features: [
      "Complete Food Business Training",
      "Authentic Recipes & Preparation Methods",
      "Kitchen Setup Guidance",
      "Operations & Staff Management",
      "Costing & Pricing Strategy",
      "Hygiene & Inventory Management",
      "Online Recorded Training",
      "Offline Practical Training (3–6 Days)",
    ],
    note: {
      title: "NOTE:",
      items: [
        "This is NOT a franchise.",
        "You operate under your own brand.",
        "No annual renewal fee.",
      ],
    },
    highlight: false,
  },
  {
    tag: "Model 2",
    slug: "franchise-branding",
    fee: 149999,
    icon: Store,
    title: "Bangarpet Chatzz™ Franchise & Branding",
    
    features: [
      "Everything in Business Training Program",
      "Right to Use the Bangarpet Chatzz™ Brand*",
      "Branding Support",
      "Franchise Guidance",
      "Online or Offline Training (3–6 Days)",
    ],
    renewal: {
      label: "Annual Brand Renewal Fee",
      amount: 39999,
    },
    disclaimer: "*As per company terms and conditions.",
    highlight: true,
  },
];
