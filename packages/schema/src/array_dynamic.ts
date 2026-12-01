import z from "zod";
import { MockSchema } from "./mock_schema.js";
import { CountOrRange } from "./faker_dynamic.js";

// The shared CountOrRange permits an equal { min, max } range. For an array
// length that is pointless — a range collapsing to a single value should be
// written as a plain number — so the array also rejects min === max, tightening
// the effective rule to a strict min < max. The check is min !== max (not
// min < max) so a reversed range reports only CountOrRange's own min <= max
// error rather than both messages at once.
const ArrayLength = CountOrRange.refine(
  (length) => typeof length === "number" || length.min !== length.max,
  {
    message:
      "for a fixed length, pass a number instead of a { min, max } range",
  },
);

export const DynamicArrayOptions = z.object({
  length: ArrayLength,
});

export type DynamicArrayOptionsType = z.infer<typeof DynamicArrayOptions>;

export const DynamicArraySchema = z.object({
  $type: z.literal("array"),
  options: DynamicArrayOptions,
  // `mapSchema` is read lazily so the reference to `MockSchema` is deferred to
  // parse time. `mock_schema.ts` imports this module, so an eager reference
  // would resolve to `undefined` during that circular load and crash Zod with
  // "expected a Zod schema". This mirrors the `z.lazy` in `MockSchemaValue`.
  mapSchema: z.lazy(() => MockSchema),
});

export type DynamicArraySchemaType = z.infer<typeof DynamicArraySchema>;
