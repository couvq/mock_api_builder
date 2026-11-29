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

export const MockSchemaValue: z.ZodType<MockSchemaValueType> = z.lazy(() =>
  z.union([
    // Dynamic `{ type, options }` must precede z.record: a dynamic object also
    // validates as a plain record, and z.union returns the first match.
    FakerDynamicSchema,
    FakerFlatSchema,
    z.string(),
    z.number(),
    z.boolean(),
    z.array(MockSchemaValue),
    z.record(z.string(), MockSchemaValue),
  ]),
);

export const MockSchema = MockSchemaValue;

export type MockSchemaType = z.infer<typeof MockSchema>;
