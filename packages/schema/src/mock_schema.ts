import { z } from "zod";

import { FakerFlatSchema, type FlatFakerType } from "./faker_flat.js";
import { FakerDynamicSchema, type DynamicFakerType } from "./faker_dynamic.js";

export type MockSchemaValueType =
  | FlatFakerType
  | DynamicFakerType
  | string
  | number
  | boolean
  | Array<MockSchemaValueType>
  | { [key: string]: MockSchemaValueType };

// An object carrying the reserved `$fake` key is a dynamic faker directive.
const isFakeDirective = (
  value: MockSchemaValueType,
): value is { [key: string]: MockSchemaValueType } =>
  typeof value === "object" && !Array.isArray(value) && "$fake" in value;

export const MockSchemaValue: z.ZodType<MockSchemaValueType> = z.lazy(() =>
  z
    .union([
      // Dynamic `{ $fake, options }` precedes z.record so a valid directive
      // matches it rather than the permissive record catch-all.
      FakerDynamicSchema,
      FakerFlatSchema,
      z.string(),
      z.number(),
      z.boolean(),
      z.array(MockSchemaValue),
      z.record(z.string(), MockSchemaValue),
    ])
    // A near-miss directive (typo'd option/type, missing required option) fails
    // FakerDynamicSchema and would otherwise fall through to z.record and be
    // kept as plain data. Re-validate any `$fake`-bearing object and surface
    // FakerDynamicSchema's precise error instead of degrading silently.
    .superRefine((value, ctx) => {
      if (!isFakeDirective(value)) return;
      const result = FakerDynamicSchema.safeParse(value);
      if (result.success) return;
      // Re-emit FakerDynamicSchema's issues at this path. The cast only bridges
      // exactOptionalPropertyTypes (a resolved issue vs. the raw-issue input);
      // passing the issue through is sound, and keeps its code/keys/path intact.
      for (const issue of result.error.issues) {
        ctx.addIssue(issue as unknown as Parameters<typeof ctx.addIssue>[0]);
      }
    }),
);

export const MockSchema = MockSchemaValue;

export type MockSchemaType = z.infer<typeof MockSchema>;
