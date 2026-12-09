import { describe, expect, it } from "vitest";
import { programModels } from "./program-models";

describe("model page program fees", () => {
  it("keeps training at ₹49,999", () => {
    expect(programModels.find(model => model.slug === "business-training")?.fee).toBe(49999);
  });
  it("keeps franchise and branding at ₹1,49,999", () => {
    expect(programModels.find(model => model.slug === "franchise-branding")?.fee).toBe(149999);
  });
  it("keeps annual brand renewal at ₹39,999", () => {
    expect(programModels.find(model => model.slug === "franchise-branding")?.renewal?.amount).toBe(39999);
  });
});