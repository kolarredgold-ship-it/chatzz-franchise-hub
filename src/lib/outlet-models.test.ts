import { describe, expect, it } from "vitest";
import { outletModels, outletEnquiry } from "./outlet-models";
describe("outlet total investments", () => {
  it("removes the kiosk from available outlet models", () => expect(outletModels.map(m => m.id)).toEqual(["cafe"]));
  it("sets cafe total investment to ₹15 lakh", () => expect(outletModels.find(m => m.id === "cafe")?.investment).toBe(1500000));
  it("sends the chosen format and total investment to WhatsApp", () => {
    const url = new URL(outletEnquiry("Café Model", 1500000));
    expect(url.pathname).toBe("/919738959525");
    expect(url.searchParams.get("text")).toContain("Café Model with ₹15,00,000 total investment");
  });
});