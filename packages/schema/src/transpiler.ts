import {
  Airline,
  Airplane,
  Airport,
  ChemicalElement,
  Language,
  Unit,
  type FakerGeneratedValue,
  fakerGeneratorsFlat,
  fakerGeneratorsDynamic,
} from "./generators.js";
import { FakerFlatSchema, type FlatFakerType } from "./faker_flat.js";
import { FakerDynamicSchema, type DynamicFakerType } from "./faker_dynamic.js";
import {
  MockSchema,
  type MockSchemaValueType,
  type MockSchemaType,
} from "./mock_schema.js";
import { MockGenerationError, MockSchemaValidationError } from "./errors.js";
import { DynamicArraySchema } from "./array_dynamic.js";
import { faker } from "@faker-js/faker";

export type TranspiledSchema =
  | string
  | Airline
  | Airplane
  | Airport
  | Language
  | ChemicalElement
  | Unit
  | number
  | boolean
  | TranspiledSchema[]
  | { [key: string]: TranspiledSchema };

const transpileValue = (value: MockSchemaValueType): TranspiledSchema => {
  if (typeof value === "string") {
    // plain root fake values 'fake.person.firstName', etc.
    if (FakerFlatSchema.safeParse(value).success) {
      return fakerGeneratorsFlat[value as FlatFakerType]();
    }
    return value;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((val) => transpileValue(val));
  }

  // dynamic array values, e.g. { $type: "array", options: {...}, mapSchema: {...}}
  const dynamicArraySchema = DynamicArraySchema.safeParse(value);
  if (dynamicArraySchema.success) {
    const { options, mapSchema } = dynamicArraySchema.data;

    // length: number | {min, max}
    const { length } = options;
    if (typeof length === "number")
      return Array.from({ length }).map(() => transpileValue(mapSchema));

    const { min, max } = length;
    const numBetween = faker.number.int({ min, max });
    return Array.from({ length: numBetween }).map(() =>
      transpileValue(mapSchema),
    );
  }

  // dynamic fake values, e.g. { $fake: "fake.airline.flightNumber", options: {...} }
  const fakeDynamicSchema = FakerDynamicSchema.safeParse(value);
  if (fakeDynamicSchema.success) {
    const { $fake, options } = fakeDynamicSchema.data;
    // `$fake` and `options` are correlated, but indexing the map with a union
    // key widens the parameter to the full options union, which TS can't match
    // to the narrowed `options`. The parse guarantees they correspond, so the
    // cast is sound; adding a new dynamic type needs no change here.
    const generate = fakerGeneratorsDynamic[$fake] as (
      options: DynamicFakerType["options"],
    ) => FakerGeneratedValue;
    // Options validate against the schema but faker can still reject them at
    // runtime (e.g. min > max); surface that as a generation error, not a crash.
    try {
      return generate(options);
    } catch (cause) {
      throw new MockGenerationError($fake, cause);
    }
  }

  const nested: Record<string, TranspiledSchema> = {};
  for (const [key, childValue] of Object.entries(
    value as Record<string, MockSchemaValueType>,
  )) {
    nested[key] = transpileValue(childValue);
  }
  return nested;
};

export const transpile = (schema: MockSchemaType): TranspiledSchema => {
  const parsed = MockSchema.safeParse(schema);

  if (!parsed.success) {
    throw new MockSchemaValidationError(parsed.error);
  }

  return transpileValue(parsed.data);
};
