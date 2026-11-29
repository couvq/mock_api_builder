import {
  Airline,
  Airplane,
  Airport,
  ChemicalElement,
  Language,
  Unit,
  fakerGenerators,
} from "./generators.js";
import {
  FakerSchema,
  MockSchema,
  type FakerType,
  type MockSchemaValueType,
  type MockSchemaType,
} from "./mock_schema.js";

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
    if (FakerSchema.safeParse(value).success) {
      return fakerGenerators[value as FakerType]();
    }
    return value;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((val) => transpileValue(val));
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
    console.error(parsed.error);
    return {};
  }

  return transpileValue(parsed.data);
};
