import data from "./franchise-guides.json";
import bangarpetData from "./bangarpet-guides.json";
import { withBrandTrademark } from "./brand";

export const SITE_URL = "https://bangarpetchatzz.com";
export type FranchiseGuideData = {
  slug: string;
  title: string;
  description: string;
  subject: string;
  category: string;
  angle: string;
  eyebrow: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  checklist: string[];
  sourceUrl?: string;
  sourceLabel?: string;
};
function formatGuide(guide: FranchiseGuideData): FranchiseGuideData {
  return {
    ...guide,
    title: withBrandTrademark(guide.title),
    description: withBrandTrademark(guide.description),
    subject: withBrandTrademark(guide.subject),
    eyebrow: withBrandTrademark(guide.eyebrow),
    intro: withBrandTrademark(guide.intro),
    sections: guide.sections.map(section => ({
      heading: withBrandTrademark(section.heading),
      paragraphs: section.paragraphs.map(withBrandTrademark),
    })),
    checklist: guide.checklist.map(withBrandTrademark),
    sourceLabel: guide.sourceLabel ? withBrandTrademark(guide.sourceLabel) : undefined,
  };
}
export const bangarpetGuides: FranchiseGuideData[] = bangarpetData.map(formatGuide);
export const franchiseGuides = [...bangarpetGuides, ...data.map(formatGuide)];
export const guideCategories = [...new Set(franchiseGuides.map(guide => guide.category))];

export type GuideCategoryGroup = { category: string; guides: FranchiseGuideData[] };

/** Every guide, grouped by category, for footer/navigation listings. */
export const guidesByCategory: GuideCategoryGroup[] = guideCategories.map(category => ({
  category,
  guides: franchiseGuides.filter(guide => guide.category === category),
}));
export function guideEnquiry(title: string) {
  return `https://wa.me/919738959525?text=${encodeURIComponent(`Hi, I read your guide: ${title}. Please help me compare Bangarpet Chatzz™ options for my budget and location, including confirmed costs, inclusions and recurring terms.`)}`;
}