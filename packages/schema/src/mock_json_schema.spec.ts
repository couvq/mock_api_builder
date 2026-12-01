import { describe, expect, it } from "vitest";
import { MockJsonSchema } from "./mock_json_schema.js";
import { FakerDynamicSchema } from "./faker_dynamic.js";

type JsonSchema = Record<string, unknown> & {
  oneOf?: JsonSchema[];
  anyOf?: JsonSchema[];
  properties?: Record<string, JsonSchema>;
  additionalProperties?: boolean | JsonSchema;
  required?: string[];
  const?: unknown;
  not?: JsonSchema;
};

const defs = (
  MockJsonSchema as {
    definitions: { directive: JsonSchema; value: JsonSchema };
  }
).definitions;

describe("MockJsonSchema", () => {
  it("points at the recursive value definition", () => {
    expect((MockJsonSchema as { $ref: string }).$ref).toBe(
      "#/definitions/value",
    );
  });

  it("has a directive branch per dynamic faker type", () => {
    expect(defs.directive.oneOf).toHaveLength(
      FakerDynamicSchema.options.length,
    );
  });

  it("makes each directive's options strict with a $fake const", () => {
    const flight = defs.directive.oneOf?.find(
      (branch) =>
        branch.properties?.$fake?.const === "fake.airline.flightNumber",
    );
    expect(flight?.required).toEqual(["$fake", "options"]);
    // strict() → unknown option keys are rejected (the typo footgun).
    expect(flight?.properties?.options?.additionalProperties).toBe(false);
  });

  it("keeps required options required", () => {
    const fromChars = defs.directive.oneOf?.find(
      (branch) =>
        branch.properties?.$fake?.const === "fake.string.fromCharacters",
    );
    expect(fromChars?.properties?.options?.required).toContain("characters");
  });

  it("forbids a plain record from carrying the reserved $fake key", () => {
    const record = defs.value.anyOf?.find(
      (branch) => branch.type === "object" && branch.not !== undefined,
    );
    expect(record?.not?.required).toEqual(["$fake"]);
  });

  it("leaves faker string types loose (no enum) to avoid completion duplicates", () => {
    const stringBranch = defs.value.anyOf?.find(
      (branch) => branch.type === "string",
    );
    expect(stringBranch).toEqual({ type: "string" });
  });
});
