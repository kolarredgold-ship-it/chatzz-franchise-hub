import { describe, expect, it } from "vitest";
import { bangarpetGuides, franchiseGuides, guideEnquiry, guidesByCategory, SITE_URL } from "./franchise-guides";

describe("franchise research collection", () => {
  it("uses the brand domain as the preferred address for public pages", () => {
    expect(SITE_URL).toBe("https://bangarpetchatzz.com");
  });
  it("preserves the original 100 guides and adds 11 individually addressable Bangarpet query pages", () => {
    expect(franchiseGuides).toHaveLength(111);
    expect(new Set(franchiseGuides.map(g => g.slug)).size).toBe(111);
    expect(bangarpetGuides.map(g => g.slug)).toEqual([
      "bangarpet-chats-franchise-contact-number", "bangarpet-chats-franchise-cost",
      "bangarpet-chats-franchise-profit-margin", "how-to-get-bangarpet-chats-franchise",
      "bangarpet-chats-franchise-price-in-karnataka", "bangarpet-chats-franchise-cost-in-bangalore",
      "bangarpet-chats-near-me", "how-to-get-bangarpet-chats-franchise-online",
      "king-of-bangarpet-franchise", "bangarpet-chats-kolar", "bangarpet-chats-bangalore",
    ]);
  });
  it("keeps enquiries account-free and directed to the brand WhatsApp number", () => {
    const url = new URL(guideEnquiry("Amul: cost planning"));
    expect(url.pathname).toBe("/919738959525");
    expect(url.searchParams.get("text")).toContain("Bangarpet Chatzz");
    expect(url.searchParams.get("text")).toContain("Amul: cost planning");
  });
  it("lists every guide exactly once across the footer category groups", () => {
    const listed = guidesByCategory.flatMap(group => group.guides.map(g => g.slug));
    expect(listed).toHaveLength(111);
    expect(new Set(listed).size).toBe(111);
    expect(guidesByCategory.every(group => group.guides.length > 0)).toBe(true);
  });
});
