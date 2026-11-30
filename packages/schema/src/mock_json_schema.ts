import { z } from "zod";
import { FakerDynamicSchema } from "./faker_dynamic.js";

// The dynamic-directive union as JSON Schema: a `oneOf` of per-type objects,
// each with a `$fake` const and a strict `options` object (so an unknown option
// key is `additionalProperties: false` → an error, and a required option is
// `required`). `unrepresentable: "any"` keeps generation from throwing on the
// pieces JSON Schema can't express (the count-range `min < max` refine); those
// are enforced at parse time instead.
const directive = z.toJSONSchema(FakerDynamicSchema, {
  unrepresentable: "any",
});

/**
 * A JSON Schema describing a response-schema value, for the editor's Monaco
 * JSON language service — it drives inline validation and option-key
 * completion inside `options`. It mirrors {@link MockSchema} with two
 * deliberate differences:
 *
 * - Faker *string* types stay a plain `string` (not an enum), so Monaco does
 *   not duplicate the flat-type completions the faker provider already offers;
 *   a bare string is valid either way.
 * - The reserved-`$fake` rule (any object carrying `$fake` must be a valid
 *   directive) is encoded structurally — a plain record is forbidden the
 *   `$fake` key — because the `superRefine` that enforces it at parse time
 *   cannot be represented in JSON Schema.
 */
export const MockJsonSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $ref: "#/definitions/value",
  definitions: {
    directive: { oneOf: directive.oneOf },
    value: {
      anyOf: [
        { $ref: "#/definitions/directive" },
        { type: "string" },
        { type: "number" },
        { type: "boolean" },
        { type: "array", items: { $ref: "#/definitions/value" } },
        {
          // A plain record may hold any values, but not a `$fake` key: that
          // marks a faker directive, which must match `directive` above.
          type: "object",
          not: { required: ["$fake"] },
          additionalProperties: { $ref: "#/definitions/value" },
        },
      ],
    },
  },
};
