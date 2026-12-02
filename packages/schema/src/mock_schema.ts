import { z } from "zod";

import { FakerFlatSchema, type FlatFakerType } from "./faker_flat.js";
import { FakerDynamicSchema, type DynamicFakerType } from "./faker_dynamic.js";
import {
  DynamicArraySchema,
  type DynamicArrayOptionsType,
} from "./array_dynamic.js";

export type MockSchemaValueType =
  | FlatFakerType
  | DynamicFakerType
  // Dynamic array directive. Written out structurally (rather than reusing
  // `z.infer<typeof DynamicArraySchema>`) so the self-reference stays a
  // deferred alias reference like the `Array`/record members below; inferring
  // it from the schema makes the alias circular (TS2456).
  | {
      $type: "array";
      options: DynamicArrayOptionsType;
      mapSchema: MockSchemaValueType;
    }
  | string
  | number
  | boolean
  | Array<MockSchemaValueType>
  | { [key: string]: MockSchemaValueType };

// A plain object carrying one of these reserved keys is a dynamic directive,
// each validated by its own dedicated schema: `$fake` by FakerDynamicSchema,
// `$type` by DynamicArraySchema.
const hasKey = (
  value: MockSchemaValueType,
  key: "$fake" | "$type",
): value is { [key: string]: MockSchemaValueType } =>
  typeof value === "object" && !Array.isArray(value) && key in value;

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
      DynamicArraySchema,
      z.record(z.string(), MockSchemaValue),
    ])
    // A near-miss directive (typo'd option/type, missing required option) fails
    // its dedicated schema and would otherwise fall through to z.record and be
    // kept as plain data. Re-validate any object carrying a reserved directive
    // key and surface that schema's precise error instead of degrading silently.
    .superRefine((value, ctx) => {
      const directive = hasKey(value, "$fake")
        ? FakerDynamicSchema
        : hasKey(value, "$type")
          ? DynamicArraySchema
          : null;
      if (!directive) return;
      const result = directive.safeParse(value);
      if (result.success) return;
      // Re-emit the dedicated schema's issues at this path. The cast only
      // bridges exactOptionalPropertyTypes (a resolved issue vs. the raw-issue
      // input); passing the issue through is sound, and keeps its code/keys/path
      // intact.
      for (const issue of result.error.issues) {
        ctx.addIssue(issue as unknown as Parameters<typeof ctx.addIssue>[0]);
      }
    }),
);

export const MockSchema = MockSchemaValue;

export type MockSchemaType = z.infer<typeof MockSchema>;
