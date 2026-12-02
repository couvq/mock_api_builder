import z from "zod";
import { MockSchema } from "./mock_schema.js";

// An array length is a positive integer, or an inclusive { min, max } range for
// a random length. Unlike the shared CountOrRange — which permits min === max,
// valid for faker counts — an array range must be strictly min < max, since a
// range collapsing to a single value should be written as a plain number.
// Defined independently (rather than refining CountOrRange) so that both an
// equal and a reversed range report this one array-specific message, instead of
// a reversed range surfacing CountOrRange's separate min <= max error.
const ArrayLength = z.union([
  z.number().int().positive(),
  z
    .object({
      min: z.number().int().positive(),
      max: z.number().int().positive(),
    })
    .strict()
    .refine((r) => r.min < r.max, {
      message:
        "array length range must have min < max; use a plain number for a fixed length",
    }),
]);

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
