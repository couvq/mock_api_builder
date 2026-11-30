import { describe, expect, it } from "vitest";
import { DynamicFakerTypes, FakerDynamicSchema } from "./faker_dynamic.js";

describe("DynamicFakerTypes", () => {
  it("lists the $fake literal of every dynamic type, without duplicates", () => {
    expect(DynamicFakerTypes).toHaveLength(FakerDynamicSchema.options.length);
    expect(new Set(DynamicFakerTypes).size).toBe(DynamicFakerTypes.length);
  });

  it("includes option-bearing flat types and dynamic-only types", () => {
    expect(DynamicFakerTypes).toContain("fake.airline.flightNumber");
    expect(DynamicFakerTypes).toContain("fake.date.between");
  });
});
